"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp, Check, Copy, Pencil, Plus, RefreshCw, Trash2 } from "lucide-react";
import { refreshFacultyPage } from "@/app/admin/actions";
import {
  FACULTY_SQL,
  createFaculty,
  deleteFaculty,
  getFaculty,
  removeFacultyPhoto,
  updateFaculty,
  uploadFacultyPhoto,
  type FacultyRecord,
} from "@/lib/faculty";

type Notify = (n: { type: "success" | "error" | "info"; text: string }) => void;

const emptyForm = { name: "", role: "Teacher", subject: "", qualification: "" };
const input = "w-full border border-[#D9D3C4] bg-white p-2.5 text-sm text-[#0F2747] outline-none focus:border-[#0F2747]";
const label = "mb-1 block text-xs font-semibold text-[#2E3A4D]";
const iconButton =
  "flex h-10 w-10 items-center justify-center border border-[#D9D3C4] text-[#2E3A4D] transition hover:bg-[#F4F2EC] disabled:opacity-30";

export default function FacultyManager({ notify }: { notify: Notify }) {
  const [members, setMembers] = useState<FacultyRecord[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "missing" | "error">("loading");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  // Form: null = closed, "new" = adding, otherwise the teacher being edited
  const [editing, setEditing] = useState<FacultyRecord | "new" | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [photo, setPhoto] = useState<File | null>(null);
  const [removePhoto, setRemovePhoto] = useState(false);

  const load = useCallback(async () => {
    const res = await getFaculty();
    if (res.ok) setMembers(res.data);
    setStatus(res.ok ? "ready" : res.missingTable ? "missing" : "error");
  }, []);

  useEffect(() => {
    let active = true;
    getFaculty().then((res) => {
      if (!active) return;
      if (res.ok) setMembers(res.data);
      setStatus(res.ok ? "ready" : res.missingTable ? "missing" : "error");
    });
    return () => {
      active = false;
    };
  }, []);

  const preview = useMemo(() => (photo ? URL.createObjectURL(photo) : null), [photo]);
  useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);

  /** Reload the list and update the public page. */
  const afterChange = async () => {
    await load();
    // If this fails the public page still refreshes by itself within a minute.
    await refreshFacultyPage().catch(() => {});
  };

  const openForm = (target: FacultyRecord | "new") => {
    setEditing(target);
    setForm(
      target === "new"
        ? emptyForm
        : { name: target.name, role: target.role, subject: target.subject, qualification: target.qualification }
    );
    setPhoto(null);
    setRemovePhoto(false);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const text = {
      name: form.name.trim(),
      role: form.role.trim(),
      subject: form.subject.trim(),
      qualification: form.qualification.trim(),
    };
    if (!text.name || !text.role || !text.subject || !text.qualification) {
      notify({ type: "error", text: "Please fill in the name, position, subject and degree." });
      return;
    }

    setBusy(true);
    const old = editing === "new" ? null : editing;
    let image = removePhoto ? "" : old?.image ?? "";
    let storage_path = removePhoto ? null : old?.storage_path ?? null;
    let uploaded: string | null = null;

    if (photo) {
      const up = await uploadFacultyPhoto(photo);
      if (!up.ok) {
        notify({ type: "error", text: `Photo was not uploaded: ${up.error}` });
        setBusy(false);
        return;
      }
      image = up.data.url;
      storage_path = uploaded = up.data.path;
    }

    const res = old
      ? await updateFaculty(old.id, { ...text, image, storage_path })
      : await createFaculty({
          ...text,
          image,
          storage_path,
          sort_order: Math.max(0, ...members.map((m) => m.sort_order)) + 1,
        });

    if (res.ok) {
      if (old?.storage_path && old.storage_path !== storage_path) await removeFacultyPhoto(old.storage_path);
      setEditing(null);
      await afterChange();
      notify({ type: "success", text: old ? `${text.name}'s details were updated.` : `${text.name} was added to the Faculty page.` });
    } else {
      if (uploaded) await removeFacultyPhoto(uploaded);
      notify({ type: "error", text: `Could not save: ${res.error}` });
    }
    setBusy(false);
  };

  const handleDelete = async (m: FacultyRecord) => {
    if (!confirm(`Remove ${m.name} from the Faculty page?`)) return;
    setBusy(true);
    const res = await deleteFaculty(m);
    if (res.ok) {
      if (editing !== "new" && editing?.id === m.id) setEditing(null);
      await afterChange();
      notify({ type: "success", text: `${m.name} was removed.` });
    } else {
      notify({ type: "error", text: `Could not remove: ${res.error}` });
    }
    setBusy(false);
  };

  /** Swap with the neighbour, then renumber only the teachers whose position changed. */
  const handleMove = async (index: number, by: -1 | 1) => {
    const order = [...members];
    [order[index], order[index + by]] = [order[index + by], order[index]];
    setBusy(true);
    const results = await Promise.all(
      order.map((m, i) => (m.sort_order === i + 1 ? null : updateFaculty(m.id, { sort_order: i + 1 })))
    );
    const failed = results.find((r) => r && !r.ok);
    if (failed && !failed.ok) notify({ type: "error", text: `Could not change the order: ${failed.error}` });
    else notify({ type: "success", text: "Order updated." });
    await afterChange();
    setBusy(false);
  };

  const copySql = async () => {
    await navigator.clipboard.writeText(FACULTY_SQL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (status === "loading") return <p className="py-16 text-center text-sm text-[#5C6573]">Loading faculty…</p>;

  if (status === "missing")
    return (
      <div className="border-t-4 border-[#C89B3C] bg-white p-6">
        <h2 className="text-2xl font-black uppercase tracking-tight text-[#0F2747]">One-time setup needed</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-[#2E3A4D]">
          <li>Click “Copy setup code” below.</li>
          <li>
            Open{" "}
            <a href="https://supabase.com/dashboard/project/_/sql/new" target="_blank" rel="noopener noreferrer" className="font-bold underline">
              Supabase SQL Editor
            </a>{" "}
            and choose the school project.
          </li>
          <li>Paste the code, click “Run”, then come back and click “Check again”.</li>
        </ol>
        <div className="mt-5 flex flex-wrap gap-3">
          <button onClick={copySql} className="inline-flex items-center gap-2 bg-[#C89B3C] px-4 py-2.5 text-sm font-bold text-[#0F2747] hover:bg-[#E4C06A]">
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied!" : "Copy setup code"}
          </button>
          <button onClick={load} className="inline-flex items-center gap-2 border border-[#D9D3C4] px-4 py-2.5 text-sm font-semibold hover:bg-[#F4F2EC]">
            <RefreshCw size={16} /> Check again
          </button>
        </div>
      </div>
    );

  if (status === "error")
    return (
      <div className="bg-white p-6 text-sm text-[#2E3A4D]">
        <p>The faculty list could not be loaded. Please check your internet connection.</p>
        <button onClick={load} className="mt-4 inline-flex items-center gap-2 border border-[#D9D3C4] px-4 py-2.5 font-semibold hover:bg-[#F4F2EC]">
          <RefreshCw size={16} /> Try again
        </button>
      </div>
    );

  const currentPhoto = preview ?? (removePhoto || !editing || editing === "new" ? "" : editing.image);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight text-[#0F2747]">Faculty Members ({members.length})</h2>
          <p className="text-xs text-[#5C6573]">Add, edit or remove the teachers shown on the Faculty page. Use the arrows to change their order.</p>
        </div>
        <button
          onClick={() => (editing === "new" ? setEditing(null) : openForm("new"))}
          disabled={busy}
          className="inline-flex items-center gap-2 self-start bg-[#C89B3C] px-4 py-2.5 text-sm font-bold text-[#0F2747] shadow-lg transition hover:bg-[#E4C06A] disabled:opacity-50"
        >
          <Plus size={18} />
          {editing === "new" ? "Close Form" : "Add Teacher"}
        </button>
      </div>

      {editing && (
        <form
          key={editing === "new" ? "new" : editing.id}
          onSubmit={handleSave}
          className="space-y-5 border-t-4 border-[#C89B3C] bg-white p-6 shadow-xl"
        >
          <h3 className="border-b border-[#E3DED2] pb-3 text-base font-black uppercase tracking-tight text-[#0F2747]">
            {editing === "new" ? "Add a teacher" : `Edit ${editing.name}`}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="f-name" className={label}>Name *</label>
              <input id="f-name" required maxLength={80} autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Meenakshi" className={input} />
            </div>
            <div>
              <label htmlFor="f-role" className={label}>Position *</label>
              <input id="f-role" required maxLength={40} list="f-roles" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className={input} />
              <datalist id="f-roles">
                {["Principal", "Vice Principal", "Senior Teacher", "Teacher", "Sports Teacher"].map((r) => (
                  <option key={r} value={r} />
                ))}
              </datalist>
            </div>
            <div>
              <label htmlFor="f-subject" className={label}>Subject *</label>
              <input id="f-subject" required maxLength={80} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="e.g. Mathematics" className={input} />
            </div>
            <div>
              <label htmlFor="f-degree" className={label}>Degree *</label>
              <input id="f-degree" required maxLength={80} value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} placeholder="e.g. M.Sc, B.Ed" className={input} />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Photo src={currentPhoto} name={form.name} />
            <div className="min-w-0 flex-1">
              <label htmlFor="f-photo" className={label}>Photo (optional)</label>
              <input
                id="f-photo"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  setPhoto(e.target.files?.[0] ?? null);
                  setRemovePhoto(false);
                }}
                className="w-full text-sm text-[#2E3A4D] file:mr-3 file:border-0 file:bg-[#0F2747] file:px-4 file:py-2 file:text-xs file:font-bold file:text-white"
              />
              <p className="mt-1.5 text-xs text-[#5C6573]">An upright photo works best. Without one, the school crest is shown.</p>
              {currentPhoto && !photo && (
                <button type="button" onClick={() => setRemovePhoto(true)} className="mt-1 text-xs font-semibold text-red-700 underline">
                  Remove photo
                </button>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <button type="submit" disabled={busy} className="bg-[#0F2747] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#17365F] disabled:opacity-50">
              {busy ? "Saving…" : "Save"}
            </button>
            <button type="button" onClick={() => setEditing(null)} disabled={busy} className="border border-[#D9D3C4] px-6 py-2.5 text-sm font-semibold hover:bg-[#F4F2EC]">
              Cancel
            </button>
          </div>
        </form>
      )}

      {members.length === 0 ? (
        <p className="bg-white p-10 text-center text-sm text-[#5C6573]">No teachers yet. Click “Add Teacher” to start.</p>
      ) : (
        <ul className="space-y-3">
          {members.map((m, i) => (
            <li key={m.id} className="flex flex-wrap items-center gap-4 border border-[#E3DED2] bg-white p-4">
              <Photo src={m.image} name={m.name} />
              <div className="min-w-[160px] flex-1">
                <p className="font-black uppercase tracking-tight text-[#0F2747]">{m.name}</p>
                <p className="text-sm text-[#2E3A4D]">{m.role} · {m.subject}</p>
                <p className="text-xs text-[#5C6573]">{m.qualification}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleMove(i, -1)} disabled={busy || i === 0} aria-label={`Move ${m.name} up`} className={iconButton}><ArrowUp size={16} /></button>
                <button onClick={() => handleMove(i, 1)} disabled={busy || i === members.length - 1} aria-label={`Move ${m.name} down`} className={iconButton}><ArrowDown size={16} /></button>
                <button onClick={() => openForm(m)} disabled={busy} aria-label={`Edit ${m.name}`} className={iconButton}><Pencil size={16} /></button>
                <button onClick={() => handleDelete(m)} disabled={busy} aria-label={`Remove ${m.name}`} className={`${iconButton} !text-red-700 hover:!bg-red-50`}><Trash2 size={16} /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Photo({ src, name }: { src: string; name: string }) {
  return (
    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#0F2747]">
      <Image src={src || "/crest.png"} alt={src ? name : ""} fill sizes="64px" unoptimized className={src ? "object-cover object-top" : "object-contain p-2"} />
    </div>
  );
}
