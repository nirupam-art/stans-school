"use server";

import { revalidatePath } from "next/cache";

/** Makes faculty changes appear on the website straight away. Changes no data itself. */
export async function refreshFacultyPage() {
  revalidatePath("/faculty");
}
