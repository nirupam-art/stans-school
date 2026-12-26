import { supabase } from "./supabase";

export interface FacultyRecord {
  id: string;
  name: string;
  role: string;
  subject: string;
  qualification: string;
  /** Public photo address; empty shows the school crest instead. */
  image: string;
  /** Set only for photos uploaded through the admin page. */
  storage_path: string | null;
  sort_order: number;
}

export type FacultyInput = Omit<FacultyRecord, "id">;

type Result<T> = { ok: true; data: T } | { ok: false; error: string; missingTable: boolean };

const BUCKET = "gallery-images";
const MAX_SIDE = 1000; // px; teacher photos are shown at ~400px wide

function fail(error: { message: string; code?: string }): { ok: false; error: string; missingTable: boolean } {
  return { ok: false, error: error.message, missingTable: error.code === "PGRST205" || error.code === "42P01" };
}

/** Supabase reports success but returns no rows when security rules block a change. */
const NOT_SAVED = { message: "Nothing was saved. Please sign out, sign in again and retry." };

export async function getFaculty(): Promise<Result<FacultyRecord[]>> {
  const { data, error } = await supabase
    .from("faculty")
    .select("id,name,role,subject,qualification,image,storage_path,sort_order")
    .order("sort_order")
    .order("created_at");
  return error ? fail(error) : { ok: true, data: data as FacultyRecord[] };
}

export async function createFaculty(input: FacultyInput): Promise<Result<null>> {
  const { data, error } = await supabase.from("faculty").insert([input]).select("id");
  if (error) return fail(error);
  return data.length ? { ok: true, data: null } : fail(NOT_SAVED);
}

export async function updateFaculty(id: string, changes: Partial<FacultyInput>): Promise<Result<null>> {
  const { data, error } = await supabase.from("faculty").update(changes).eq("id", id).select("id");
  if (error) return fail(error);
  return data.length ? { ok: true, data: null } : fail(NOT_SAVED);
}

export async function deleteFaculty(member: FacultyRecord): Promise<Result<null>> {
  const { data, error } = await supabase.from("faculty").delete().eq("id", member.id).select("id");
  if (error) return fail(error);
  if (!data.length) return fail(NOT_SAVED);
  if (member.storage_path) await removeFacultyPhoto(member.storage_path);
  return { ok: true, data: null };
}

/** Phone photos are several MB; shrink them in the browser so the page stays fast. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no canvas");
  ctx.fillStyle = "#ffffff"; // transparent photos would otherwise turn black
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("no blob"))), "image/jpeg", 0.85)
  );
}

export async function uploadFacultyPhoto(file: File): Promise<Result<{ url: string; path: string }>> {
  let photo: Blob;
  try {
    photo = await shrink(file);
  } catch {
    return fail({ message: "This photo could not be read. Please use a JPG or PNG picture." });
  }
  const path = `faculty/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, photo, { contentType: "image/jpeg", cacheControl: "31536000" });
  if (error) return fail(error);
  return { ok: true, data: { url: supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl, path } };
}

export async function removeFacultyPhoto(path: string) {
  await supabase.storage.from(BUCKET).remove([path]);
}

/** Shown until the faculty table has been created in Supabase. */
export const defaultFaculty: FacultyInput[] = [
  { name: "Kishore Singh Rajpurohit", role: "Principal", subject: "School Leadership & Administration", qualification: "Experienced Educationist", image: "/principal_new.png", storage_path: null, sort_order: 1 },
  { name: "Meenakshi", role: "Senior Teacher", subject: "Science", qualification: "B.Sc, B.Ed", image: "/Faculty/meenakshi.png", storage_path: null, sort_order: 2 },
  { name: "Bhagwati", role: "Teacher", subject: "Mathematics", qualification: "M.Sc, B.Ed", image: "/Faculty/bhagwati.png", storage_path: null, sort_order: 3 },
  { name: "Sapna", role: "Teacher", subject: "English", qualification: "M.A, B.Ed", image: "/Faculty/sapna.png", storage_path: null, sort_order: 4 },
  { name: "Komal", role: "Teacher", subject: "Social Science", qualification: "M.A, B.Ed", image: "/Faculty/komal.png", storage_path: null, sort_order: 5 },
];

const quote = (s: string) => `'${s.replace(/'/g, "''")}'`;

/** One-time setup, safe to run more than once. Photos reuse the existing 'gallery-images' bucket. */
export const FACULTY_SQL = `-- Faculty table
CREATE TABLE IF NOT EXISTS public.faculty (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'Teacher',
  subject TEXT NOT NULL DEFAULT '',
  qualification TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '',
  storage_path TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.faculty ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.faculty TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.faculty TO authenticated;

-- Everyone can see the faculty list
DROP POLICY IF EXISTS "Allow public select on faculty" ON public.faculty;
CREATE POLICY "Allow public select on faculty" ON public.faculty
  FOR SELECT USING (true);

-- Only signed-in admins can change it
DROP POLICY IF EXISTS "Allow authenticated insert on faculty" ON public.faculty;
CREATE POLICY "Allow authenticated insert on faculty" ON public.faculty
  FOR INSERT TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Allow authenticated update on faculty" ON public.faculty;
CREATE POLICY "Allow authenticated update on faculty" ON public.faculty
  FOR UPDATE TO authenticated USING (true);

DROP POLICY IF EXISTS "Allow authenticated delete on faculty" ON public.faculty;
CREATE POLICY "Allow authenticated delete on faculty" ON public.faculty
  FOR DELETE TO authenticated USING (true);

-- Add the current teachers, only if the table is empty
INSERT INTO public.faculty (name, role, subject, qualification, image, sort_order)
SELECT * FROM (VALUES
${defaultFaculty.map((f) => `  (${[f.name, f.role, f.subject, f.qualification, f.image].map(quote).join(", ")}, ${f.sort_order})`).join(",\n")}
) AS v
WHERE NOT EXISTS (SELECT 1 FROM public.faculty);

NOTIFY pgrst, 'reload schema';
`;
