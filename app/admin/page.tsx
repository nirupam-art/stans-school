"use client";

import { useEffect, useState, useMemo } from "react";
import FacultyManager from "@/components/admin/FacultyManager";
import CrestSpinner from "@/components/site/CrestSpinner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  supabase,
  getAdmissions,
  updateAdmissionStatus,
  deleteAdmission,
  getAllAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
  toggleAnnouncementActive,
  getGalleryPhotos,
  createGalleryPhoto,
  deleteGalleryPhoto,
  uploadGalleryImage,
  AdmissionRecord,
  AnnouncementRecord,
  GalleryRecord,
  SUPABASE_SQL_SCHEMA,
} from "@/lib/supabase";
import {
  LogOut,
  Users,
  Bell,
  Database,
  Search,
  Trash2,
  Phone,
  Mail,
  Plus,
  RefreshCw,
  Copy,
  Check,
  ExternalLink,
  Calendar,
  AlertCircle,
  FileText,
  Image as ImageIcon,
  Upload,
  FileImage,
  GraduationCap,
} from "lucide-react";

export default function AdminDashboardPage() {
  const router = useRouter();

  // Auth State
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminUser, setAdminUser] = useState<string | null>(null);

  // Tab Navigation: 'admissions' | 'announcements' | 'gallery' | 'faculty' | 'database'
  const [activeTab, setActiveTab] = useState<"admissions" | "announcements" | "gallery" | "faculty" | "database">("admissions");

  // Admissions State
  const [admissions, setAdmissions] = useState<AdmissionRecord[]>([]);
  const [loadingAdmissions, setLoadingAdmissions] = useState(false);
  const [admissionsSearch, setAdmissionsSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedAdmission, setSelectedAdmission] = useState<AdmissionRecord | null>(null);

  // Announcements State
  const [announcements, setAnnouncements] = useState<AnnouncementRecord[]>([]);
  const [loadingAnnouncements, setLoadingAnnouncements] = useState(false);
  const [showAddAnnouncement, setShowAddAnnouncement] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newTag, setNewTag] = useState("Notice");
  const [newDesc, setNewDesc] = useState("");
  const [redirectOption, setRedirectOption] = useState<string>("none");
  const [customHref, setCustomHref] = useState<string>("");
  const [savingAnnouncement, setSavingAnnouncement] = useState(false);

  // Gallery State
  const [galleryPhotos, setGalleryPhotos] = useState<GalleryRecord[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(false);
  const [showAddPhoto, setShowAddPhoto] = useState(false);
  const [uploadMode, setUploadMode] = useState<"file" | "url">("file");
  const [photoTitle, setPhotoTitle] = useState("");
  const [photoCategory, setPhotoCategory] = useState("Annual Function");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoUrlInput, setPhotoUrlInput] = useState("");
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [galleryCategoryFilter, setGalleryCategoryFilter] = useState("ALL");

  // SQL Copy State
  const [copiedSql, setCopiedSql] = useState(false);

  // General Notification
  const [notification, setNotification] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);

  // Check auth session
  useEffect(() => {
    async function checkAuth() {
      try {
        const { data } = await supabase.auth.getSession();
        if (!data.session) {
          router.replace("/admin/login");
          return;
        }
        setAdminUser(data.session.user.email || "Admin");
        setCheckingAuth(false);
      } catch {
        router.replace("/admin/login");
      }
    }

    checkAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.replace("/admin/login");
      } else {
        setAdminUser(session.user.email || "Admin");
        setCheckingAuth(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [router]);

  // Load Data
  const loadAdmissionsData = async () => {
    setLoadingAdmissions(true);
    const res = await getAdmissions();
    if (res.success) {
      setAdmissions(res.data);
    } else {
      setNotification({
        type: "info",
        text: `Admissions note: ${res.error}. If tables are not created yet, please check the 'Database Setup' tab.`,
      });
    }
    setLoadingAdmissions(false);
  };

  const loadAnnouncementsData = async () => {
    setLoadingAnnouncements(true);
    const res = await getAllAnnouncements();
    if (res.success) {
      setAnnouncements(res.data);
    }
    setLoadingAnnouncements(false);
  };

  const loadGalleryData = async () => {
    setLoadingGallery(true);
    const res = await getGalleryPhotos();
    if (res.success) {
      setGalleryPhotos(res.data);
    }
    setLoadingGallery(false);
  };

  useEffect(() => {
    let isMounted = true;

    async function initialFetch() {
      if (checkingAuth) return;

      const [admRes, annRes, galRes] = await Promise.all([
        getAdmissions(),
        getAllAnnouncements(),
        getGalleryPhotos(),
      ]);

      if (!isMounted) return;

      if (admRes.success) {
        setAdmissions(admRes.data);
      }
      if (annRes.success) {
        setAnnouncements(annRes.data);
      }
      if (galRes.success) {
        setGalleryPhotos(galRes.data);
      }
    }

    initialFetch();

    return () => {
      isMounted = false;
    };
  }, [checkingAuth]);

  // Handle Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  };

  // Admission actions
  const handleStatusChange = async (id: string, status: string) => {
    const res = await updateAdmissionStatus(id, status);
    if (res.success) {
      setAdmissions((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: status as AdmissionRecord["status"] } : item
        )
      );
      if (selectedAdmission?.id === id) {
        setSelectedAdmission((prev) =>
          prev ? { ...prev, status: status as AdmissionRecord["status"] } : null
        );
      }
      setNotification({ type: "success", text: `Status updated to ${status}` });
    } else {
      setNotification({ type: "error", text: "Failed to update status: " + res.error });
    }
  };

  const handleDeleteAdmission = async (id: string) => {
    if (!confirm("Are you sure you want to delete this enquiry record?")) return;
    const res = await deleteAdmission(id);
    if (res.success) {
      setAdmissions((prev) => prev.filter((item) => item.id !== id));
      if (selectedAdmission?.id === id) setSelectedAdmission(null);
      setNotification({ type: "success", text: "Enquiry record deleted." });
    } else {
      setNotification({ type: "error", text: "Failed to delete: " + res.error });
    }
  };

  // Announcement actions
  const handleAddAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    let targetHref = "";
    if (redirectOption === "custom") {
      targetHref = customHref.trim();
    } else if (redirectOption !== "none") {
      targetHref = redirectOption;
    }

    setSavingAnnouncement(true);
    const res = await createAnnouncement({
      title: newTitle.trim(),
      date: newDate.trim() || new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" }),
      tag: newTag.trim() || "Notice",
      description: newDesc.trim(),
      href: targetHref,
      is_active: true,
    });

    if (res.success) {
      setNewTitle("");
      setNewDate("");
      setNewTag("Notice");
      setNewDesc("");
      setRedirectOption("none");
      setCustomHref("");
      setShowAddAnnouncement(false);
      loadAnnouncementsData();
      setNotification({ type: "success", text: "Announcement created successfully!" });
    } else {
      setNotification({ type: "error", text: "Failed to create announcement: " + res.error });
    }
    setSavingAnnouncement(false);
  };

  const handleToggleAnnouncement = async (id: string, currentStatus: boolean) => {
    const res = await toggleAnnouncementActive(id, !currentStatus);
    if (res.success) {
      setAnnouncements((prev) =>
        prev.map((item) => (item.id === id ? { ...item, is_active: !currentStatus } : item))
      );
    }
  };

  const handleDeleteAnnouncement = async (id: string) => {
    if (!confirm("Are you sure you want to delete this announcement?")) return;
    const res = await deleteAnnouncement(id);
    if (res.success) {
      setAnnouncements((prev) => prev.filter((item) => item.id !== id));
      setNotification({ type: "success", text: "Announcement deleted." });
    }
  };

  // Gallery actions
  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoTitle.trim()) {
      setNotification({ type: "error", text: "Please enter a title for the photo." });
      return;
    }

    setUploadingPhoto(true);

    let imageUrl = photoUrlInput.trim();
    let storagePath: string | undefined = undefined;

    if (uploadMode === "file") {
      if (!photoFile) {
        setNotification({ type: "error", text: "Please select an image file to upload." });
        setUploadingPhoto(false);
        return;
      }

      const uploadRes = await uploadGalleryImage(photoFile);
      if (!uploadRes.success) {
        setNotification({
          type: "error",
          text: `Upload failed: ${uploadRes.error}. (Make sure bucket 'gallery-images' exists in Supabase Storage or run the SQL in Database tab)`,
        });
        setUploadingPhoto(false);
        return;
      }
      imageUrl = uploadRes.url;
      storagePath = uploadRes.storagePath;
    } else {
      if (!imageUrl) {
        setNotification({ type: "error", text: "Please enter an Image URL." });
        setUploadingPhoto(false);
        return;
      }
    }

    const res = await createGalleryPhoto({
      title: photoTitle.trim(),
      category: photoCategory,
      src: imageUrl,
      storage_path: storagePath,
    });

    if (res.success) {
      setPhotoTitle("");
      setPhotoFile(null);
      setPhotoUrlInput("");
      setShowAddPhoto(false);
      loadGalleryData();
      setNotification({ type: "success", text: "Photo added to gallery successfully!" });
    } else {
      setNotification({ type: "error", text: "Failed to save photo: " + res.error });
    }

    setUploadingPhoto(false);
  };

  const handleDeletePhoto = async (id: string, storagePath?: string) => {
    if (!confirm("Are you sure you want to delete this photo from the gallery?")) return;
    const res = await deleteGalleryPhoto(id, storagePath);
    if (res.success) {
      setGalleryPhotos((prev) => prev.filter((p) => p.id !== id));
      setNotification({ type: "success", text: "Photo removed from gallery." });
    } else {
      setNotification({ type: "error", text: "Failed to delete photo: " + res.error });
    }
  };

  // Copy SQL schema
  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2500);
  };

  // Filtered Admissions
  const filteredAdmissions = useMemo(() => {
    return admissions.filter((item) => {
      const matchSearch =
        item.student_name.toLowerCase().includes(admissionsSearch.toLowerCase()) ||
        item.mobile.includes(admissionsSearch) ||
        item.father_name.toLowerCase().includes(admissionsSearch.toLowerCase()) ||
        item.class_applying.toLowerCase().includes(admissionsSearch.toLowerCase());

      const matchStatus =
        statusFilter === "ALL" || (item.status || "Pending").toUpperCase() === statusFilter.toUpperCase();

      return matchSearch && matchStatus;
    });
  }, [admissions, admissionsSearch, statusFilter]);

  // Filtered Gallery Photos
  const filteredGalleryPhotos = useMemo(() => {
    if (galleryCategoryFilter === "ALL") return galleryPhotos;
    return galleryPhotos.filter(
      (p) => p.category.toLowerCase() === galleryCategoryFilter.toLowerCase()
    );
  }, [galleryPhotos, galleryCategoryFilter]);

  // Statistics
  const stats = useMemo(() => {
    const total = admissions.length;
    const pending = admissions.filter((a) => (a.status || "Pending") === "Pending").length;
    const contacted = admissions.filter((a) => a.status === "Contacted").length;
    const admitted = admissions.filter((a) => a.status === "Admitted").length;
    return { total, pending, contacted, admitted };
  }, [admissions]);

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F2EC]">
        <div className="flex flex-col items-center gap-4">
          <CrestSpinner size={96} />
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#5C6573]">Verifying admin access…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F2EC] text-[#1C2430]">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b-[5px] border-[#C89B3C] bg-[#0F2747] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Image src="/crest.png" alt="" width={520} height={495} className="h-auto w-12" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-black uppercase tracking-tight sm:text-lg">St. An&apos;s School</h1>
                <span className="bg-[#C89B3C] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0F2747]">Admin Portal</span>
              </div>
              <p className="text-xs text-white/70">Logged in as {adminUser}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="hidden h-10 items-center gap-1.5 border-2 border-white/30 px-4 text-xs font-extrabold uppercase tracking-wider text-white transition hover:border-white hover:bg-white hover:text-[#0F2747] sm:inline-flex"
            >
              <ExternalLink size={14} />
              View Website
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex h-10 items-center gap-1.5 bg-[#C89B3C] px-4 text-xs font-extrabold uppercase tracking-wider text-[#0F2747] transition hover:bg-[#E4C06A]"
            >
              <LogOut size={14} />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Toast Notification */}
        {notification && (
          <div
            className={`mb-6 flex items-center justify-between border p-4 text-sm font-medium ${
              notification.type === "success"
                ? "border-l-4 border-green-600 bg-green-50 text-green-800"
                : notification.type === "error"
                ? "border-l-4 border-red-600 bg-red-50 text-red-800"
                : "border-l-4 border-[#C89B3C] bg-[#C89B3C]/10 text-[#6B4E12]"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle size={18} />
              <span>{notification.text}</span>
            </div>
            <button
              onClick={() => setNotification(null)}
              className="text-xs opacity-70 hover:opacity-100"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-[#E3DED2] pb-4">
          <button
            onClick={() => setActiveTab("admissions")}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-extrabold uppercase tracking-wider transition ${
              activeTab === "admissions"
                ? "bg-[#0F2747] text-white"
                : "bg-white text-[#2E3A4D] hover:bg-[#0F2747]/5 hover:text-[#0F2747]"
            }`}
          >
            <Users size={18} />
            Admission Enquiries ({admissions.length})
          </button>

          <button
            onClick={() => setActiveTab("announcements")}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-extrabold uppercase tracking-wider transition ${
              activeTab === "announcements"
                ? "bg-[#0F2747] text-white"
                : "bg-white text-[#2E3A4D] hover:bg-[#0F2747]/5 hover:text-[#0F2747]"
            }`}
          >
            <Bell size={18} />
            Announcements & News ({announcements.length})
          </button>

          <button
            onClick={() => setActiveTab("gallery")}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-extrabold uppercase tracking-wider transition ${
              activeTab === "gallery"
                ? "bg-[#0F2747] text-white"
                : "bg-white text-[#2E3A4D] hover:bg-[#0F2747]/5 hover:text-[#0F2747]"
            }`}
          >
            <ImageIcon size={18} />
            Photo Gallery ({galleryPhotos.length})
          </button>

          <button
            onClick={() => setActiveTab("faculty")}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-extrabold uppercase tracking-wider transition ${
              activeTab === "faculty"
                ? "bg-[#0F2747] text-white"
                : "bg-white text-[#2E3A4D] hover:bg-[#0F2747]/5 hover:text-[#0F2747]"
            }`}
          >
            <GraduationCap size={18} />
            Faculty
          </button>

          <button
            onClick={() => setActiveTab("database")}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-extrabold uppercase tracking-wider transition ${
              activeTab === "database"
                ? "bg-[#0F2747] text-white"
                : "bg-white text-[#2E3A4D] hover:bg-[#0F2747]/5 hover:text-[#0F2747]"
            }`}
          >
            <Database size={18} />
            Database Setup & SQL
          </button>
        </div>

        {/* TAB 1: ADMISSIONS */}
        {activeTab === "admissions" && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="border-t-4 border-[#0F2747] bg-white p-4">
                <p className="text-xs font-medium text-[#5C6573]">Total Enquiries</p>
                <p className="mt-1 text-2xl font-black text-[#0F2747]">{stats.total}</p>
              </div>
              <div className="border-t-4 border-[#C89B3C] bg-white p-4">
                <p className="text-xs font-medium text-[#A87B22]">Pending Review</p>
                <p className="mt-1 text-2xl font-black text-[#A87B22]">{stats.pending}</p>
              </div>
              <div className="border-t-4 border-blue-600 bg-white p-4">
                <p className="text-xs font-medium text-blue-700">Contacted</p>
                <p className="mt-1 text-2xl font-black text-blue-700">{stats.contacted}</p>
              </div>
              <div className="border-t-4 border-green-600 bg-white p-4">
                <p className="text-xs font-medium text-green-700">Admitted</p>
                <p className="mt-1 text-2xl font-black text-green-700">{stats.admitted}</p>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="flex flex-col gap-3 border border-[#E3DED2] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A828E]" />
                <input
                  type="text"
                  placeholder="Search by student, parent, phone, or class..."
                  value={admissionsSearch}
                  onChange={(e) => setAdmissionsSearch(e.target.value)}
                  className="w-full border border-[#D9D3C4] bg-white py-2 pl-10 pr-4 text-sm text-[#1C2430] placeholder-[#9AA1AB] outline-none focus:border-[#0F2747]"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-[#D9D3C4] bg-white px-3 py-2 text-sm text-[#1C2430] outline-none focus:border-[#0F2747]"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="PENDING">Pending</option>
                  <option value="CONTACTED">Contacted</option>
                  <option value="ADMITTED">Admitted</option>
                  <option value="REJECTED">Rejected</option>
                </select>

                <button
                  onClick={loadAdmissionsData}
                  disabled={loadingAdmissions}
                  className="inline-flex items-center gap-1.5 border border-[#D9D3C4] bg-white px-3 py-2 text-sm font-semibold text-[#2E3A4D] transition hover:bg-[#F4F2EC] disabled:opacity-50"
                  title="Refresh admissions list"
                >
                  <RefreshCw size={16} className={loadingAdmissions ? "animate-spin" : ""} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
              </div>
            </div>

            {/* Admissions Table & Detail View */}
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="border border-[#E3DED2] bg-white overflow-hidden lg:col-span-2">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-[#2E3A4D]">
                    <thead className="border-b border-[#E3DED2] bg-[#0F2747] text-xs uppercase tracking-wider text-white font-extrabold">
                      <tr>
                        <th className="px-4 py-3.5">Student</th>
                        <th className="px-4 py-3.5">Class</th>
                        <th className="px-4 py-3.5">Contact</th>
                        <th className="px-4 py-3.5">Status</th>
                        <th className="px-4 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E3DED2]">
                      {filteredAdmissions.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-4 py-10 text-center text-[#7A828E]">
                            {loadingAdmissions
                              ? "Loading admissions from Supabase..."
                              : "No admission enquiries found."}
                          </td>
                        </tr>
                      ) : (
                        filteredAdmissions.map((adm) => (
                          <tr
                            key={adm.id}
                            onClick={() => setSelectedAdmission(adm)}
                            className={`cursor-pointer transition hover:bg-[#F4F2EC] ${
                              selectedAdmission?.id === adm.id ? "bg-[#C89B3C]/10" : ""
                            }`}
                          >
                            <td className="px-4 py-3.5 font-bold text-[#0F2747]">
                              <div>{adm.student_name}</div>
                              <div className="text-xs text-[#5C6573] font-normal">
                                Parent: {adm.father_name}
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              <span className="bg-[#0F2747] px-2 py-1 text-xs font-bold text-white">
                                {adm.class_applying}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-xs text-[#2E3A4D]">
                              <a
                                href={`tel:${adm.mobile}`}
                                onClick={(e) => e.stopPropagation()}
                                className="font-semibold text-[#A87B22] hover:underline block"
                              >
                                {adm.mobile}
                              </a>
                              <span className="text-[#5C6573]">{adm.email}</span>
                            </td>
                            <td className="px-4 py-3.5">
                              <span
                                className={` px-2.5 py-0.5 text-xs font-bold ${
                                  (adm.status || "Pending") === "Pending"
                                    ? "bg-[#C89B3C]/15 text-[#7A5A16] border border-[#C89B3C]/40"
                                    : adm.status === "Contacted"
                                    ? "bg-blue-50 text-blue-800 border border-blue-200"
                                    : adm.status === "Admitted"
                                    ? "bg-green-50 text-green-800 border border-green-200"
                                    : "bg-red-50 text-red-800 border border-red-200"
                                }`}
                              >
                                {adm.status || "Pending"}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-right">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (adm.id) handleDeleteAdmission(adm.id);
                                }}
                                className="p-1.5 text-[#5C6573] hover:bg-red-50 hover:text-red-700 transition"
                                title="Delete enquiry"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Detail Sidebar */}
              <div className="border border-[#E3DED2] bg-white p-5">
                {selectedAdmission ? (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between border-b border-[#E3DED2] pb-3">
                      <div>
                        <h3 className="text-lg font-bold text-[#0F2747]">
                          {selectedAdmission.student_name}
                        </h3>
                        <p className="text-xs text-[#A87B22]">
                          Class: {selectedAdmission.class_applying}
                        </p>
                      </div>
                      <span className="text-xs text-[#5C6573]">
                        {selectedAdmission.created_at
                          ? new Date(selectedAdmission.created_at).toLocaleDateString()
                          : "Recent"}
                      </span>
                    </div>

                    {/* Status Changer */}
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#5C6573]">
                        Application Status
                      </label>
                      <select
                        value={selectedAdmission.status || "Pending"}
                        onChange={(e) => {
                          if (selectedAdmission.id) {
                            handleStatusChange(selectedAdmission.id, e.target.value);
                          }
                        }}
                        className="w-full border border-[#D9D3C4] bg-white px-3 py-2 text-sm font-semibold text-[#1C2430] outline-none focus:border-[#0F2747]"
                      >
                        <option value="Pending">⏳ Pending</option>
                        <option value="Contacted">📞 Contacted</option>
                        <option value="Admitted">✅ Admitted</option>
                        <option value="Rejected">❌ Rejected</option>
                      </select>
                    </div>

                    {/* Student & Parent Info */}
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="text-xs text-[#5C6573] block">Date of Birth</span>
                        <span className="font-semibold text-[#1C2430]">
                          {selectedAdmission.dob || "Not specified"} ({selectedAdmission.gender})
                        </span>
                      </div>

                      <div>
                        <span className="text-xs text-[#5C6573] block">Father&apos;s Name</span>
                        <span className="font-semibold text-[#1C2430]">
                          {selectedAdmission.father_name}
                        </span>
                      </div>

                      {selectedAdmission.mother_name && (
                        <div>
                          <span className="text-xs text-[#5C6573] block">Mother&apos;s Name</span>
                          <span className="font-semibold text-[#1C2430]">
                            {selectedAdmission.mother_name}
                          </span>
                        </div>
                      )}

                      {/* Direct Actions */}
                      <div className="flex gap-2 pt-2">
                        <a
                          href={`tel:${selectedAdmission.mobile}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#C89B3C] px-3 py-2 text-xs font-bold text-[#0F2747] shadow transition hover:bg-[#E4C06A]"
                        >
                          <Phone size={14} /> Call ({selectedAdmission.mobile})
                        </a>
                        <a
                          href={`mailto:${selectedAdmission.email}`}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#D9D3C4] bg-white px-3 py-2 text-xs font-bold text-[#1C2430] transition hover:bg-[#F4F2EC]"
                        >
                          <Mail size={14} /> Email
                        </a>
                      </div>

                      {selectedAdmission.address && (
                        <div className="pt-2">
                          <span className="text-xs text-[#5C6573] block">Address</span>
                          <p className="text-xs text-[#2E3A4D] leading-relaxed bg-[#F4F2EC] p-2.5 border border-[#E3DED2] mt-1">
                            {selectedAdmission.address}
                          </p>
                        </div>
                      )}

                      {selectedAdmission.query && (
                        <div className="pt-1">
                          <span className="text-xs text-[#5C6573] block">Parent Query</span>
                          <p className="text-xs text-[#2E3A4D] leading-relaxed bg-[#F4F2EC] p-2.5 border border-[#E3DED2] mt-1 italic">
                            &quot;{selectedAdmission.query}&quot;
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="py-16 text-center text-[#7A828E]">
                    <FileText size={36} className="mx-auto mb-3 opacity-40" />
                    <p className="text-sm font-semibold">Select an enquiry to view full details</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ANNOUNCEMENTS & NEWS */}
        {activeTab === "announcements" && (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tight text-[#0F2747]">Live Announcements & News</h2>
                <p className="text-xs text-[#5C6573]">
                  Manage notifications displayed on the homepage popup and bulletins.
                </p>
              </div>

              <button
                onClick={() => setShowAddAnnouncement(!showAddAnnouncement)}
                className="inline-flex items-center gap-2 bg-[#C89B3C] px-4 py-2.5 text-sm font-bold text-[#0F2747] shadow-lg transition hover:bg-[#E4C06A]"
              >
                <Plus size={18} />
                {showAddAnnouncement ? "Close Form" : "New Announcement"}
              </button>
            </div>

            {/* Add Announcement Modal/Form */}
            {showAddAnnouncement && (
              <form
                onSubmit={handleAddAnnouncement}
                className="border-t-4 border-[#C89B3C] bg-white p-6 space-y-4 shadow-xl"
              >
                <h3 className="text-base font-black uppercase tracking-tight text-[#0F2747]">Publish New Announcement</h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#2E3A4D]">
                      Title *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rakshabandhan Celebration Notice"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full border border-[#D9D3C4] bg-white p-2.5 text-sm text-[#0F2747] outline-none focus:border-[#0F2747]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#2E3A4D]">
                      Tag / Category
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Holiday, Event, Admissions, Notice"
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      className="w-full border border-[#D9D3C4] bg-white p-2.5 text-sm text-[#0F2747] outline-none focus:border-[#0F2747]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#2E3A4D]">
                      Display Date
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. August 2026 or Important Notice"
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="w-full border border-[#D9D3C4] bg-white p-2.5 text-sm text-[#0F2747] outline-none focus:border-[#0F2747]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-[#2E3A4D]">
                      Description / Content
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Brief details about the announcement..."
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      className="w-full border border-[#D9D3C4] bg-white p-2.5 text-sm text-[#0F2747] outline-none focus:border-[#0F2747] resize-none"
                    />
                  </div>

                  {/* Redirection / Destination Section */}
                  <div className="sm:col-span-2 border-t border-[#E3DED2] pt-4 mt-2">
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#A87B22]">
                      Click Action &amp; Redirection Option
                    </label>
                    <p className="mb-3 text-xs text-[#5C6573]">
                      Select where users go when they click this news item. Choose &quot;Notice Detail Popup&quot; if it has no separate page link.
                    </p>

                    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      <label
                        className={`flex items-center gap-2.5 border p-3 cursor-pointer text-xs font-medium transition ${
                          redirectOption === "none"
                            ? "border-[#0F2747] bg-[#0F2747]/5 text-[#0F2747] font-bold"
                            : "border-[#D9D3C4] bg-white text-[#2E3A4D] hover:border-[#C89B3C]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="redirectOption"
                          value="none"
                          checked={redirectOption === "none"}
                          onChange={(e) => setRedirectOption(e.target.value)}
                          className="accent-[#0F2747]"
                        />
                        <span>📄 Notice Detail Popup (No Redirect)</span>
                      </label>

                      <label
                        className={`flex items-center gap-2.5 border p-3 cursor-pointer text-xs font-medium transition ${
                          redirectOption === "/admissions"
                            ? "border-[#0F2747] bg-[#0F2747]/5 text-[#0F2747] font-bold"
                            : "border-[#D9D3C4] bg-white text-[#2E3A4D] hover:border-[#C89B3C]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="redirectOption"
                          value="/admissions"
                          checked={redirectOption === "/admissions"}
                          onChange={(e) => setRedirectOption(e.target.value)}
                          className="accent-[#0F2747]"
                        />
                        <span>🎓 Admissions Page (/admissions)</span>
                      </label>

                      <label
                        className={`flex items-center gap-2.5 border p-3 cursor-pointer text-xs font-medium transition ${
                          redirectOption === "/contact"
                            ? "border-[#0F2747] bg-[#0F2747]/5 text-[#0F2747] font-bold"
                            : "border-[#D9D3C4] bg-white text-[#2E3A4D] hover:border-[#C89B3C]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="redirectOption"
                          value="/contact"
                          checked={redirectOption === "/contact"}
                          onChange={(e) => setRedirectOption(e.target.value)}
                          className="accent-[#0F2747]"
                        />
                        <span>📞 Contact Us Page (/contact)</span>
                      </label>

                      <label
                        className={`flex items-center gap-2.5 border p-3 cursor-pointer text-xs font-medium transition ${
                          redirectOption === "/gallery"
                            ? "border-[#0F2747] bg-[#0F2747]/5 text-[#0F2747] font-bold"
                            : "border-[#D9D3C4] bg-white text-[#2E3A4D] hover:border-[#C89B3C]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="redirectOption"
                          value="/gallery"
                          checked={redirectOption === "/gallery"}
                          onChange={(e) => setRedirectOption(e.target.value)}
                          className="accent-[#0F2747]"
                        />
                        <span>🖼️ Photo Gallery (/gallery)</span>
                      </label>

                      <label
                        className={`flex items-center gap-2.5 border p-3 cursor-pointer text-xs font-medium transition ${
                          redirectOption === "/facilities"
                            ? "border-[#0F2747] bg-[#0F2747]/5 text-[#0F2747] font-bold"
                            : "border-[#D9D3C4] bg-white text-[#2E3A4D] hover:border-[#C89B3C]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="redirectOption"
                          value="/facilities"
                          checked={redirectOption === "/facilities"}
                          onChange={(e) => setRedirectOption(e.target.value)}
                          className="accent-[#0F2747]"
                        />
                        <span>🏫 Facilities Page (/facilities)</span>
                      </label>

                      <label
                        className={`flex items-center gap-2.5 border p-3 cursor-pointer text-xs font-medium transition ${
                          redirectOption === "custom"
                            ? "border-[#0F2747] bg-[#0F2747]/5 text-[#0F2747] font-bold"
                            : "border-[#D9D3C4] bg-white text-[#2E3A4D] hover:border-[#C89B3C]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="redirectOption"
                          value="custom"
                          checked={redirectOption === "custom"}
                          onChange={(e) => setRedirectOption(e.target.value)}
                          className="accent-[#0F2747]"
                        />
                        <span>🔗 Custom URL / External Link</span>
                      </label>
                    </div>

                    {redirectOption === "custom" && (
                      <div className="mt-3">
                        <input
                          type="text"
                          required
                          placeholder="Enter custom path or URL (e.g. /events or https://...)"
                          value={customHref}
                          onChange={(e) => setCustomHref(e.target.value)}
                          className="w-full border border-[#D9D3C4] bg-white p-2.5 text-sm text-[#0F2747] outline-none focus:border-[#0F2747]"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddAnnouncement(false)}
                    className="border border-[#D9D3C4] bg-white px-4 py-2 text-sm font-semibold text-[#2E3A4D] hover:bg-[#F4F2EC]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingAnnouncement}
                    className="bg-[#C89B3C] px-5 py-2 text-sm font-bold text-[#0F2747] shadow hover:bg-[#E4C06A] disabled:opacity-50"
                  >
                    {savingAnnouncement ? "Publishing..." : "Publish Announcement"}
                  </button>
                </div>
              </form>
            )}

            {/* Announcements List */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {announcements.length === 0 ? (
                <div className="col-span-full border border-[#E3DED2] bg-white py-12 text-center text-[#7A828E]">
                  {loadingAnnouncements ? "Loading announcements..." : "No announcements published yet."}
                </div>
              ) : (
                announcements.map((item) => (
                  <div
                    key={item.id}
                    className={`flex flex-col justify-between border p-5 transition ${
                      item.is_active
                        ? "border-[#E3DED2] bg-white shadow-md"
                        : "border-[#E3DED2] bg-[#F4F2EC] opacity-60"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="bg-[#0F2747] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#E4C06A]">
                          {item.tag || "General"}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              if (item.id) handleToggleAnnouncement(item.id, !!item.is_active);
                            }}
                            className={`text-xs px-2 py-0.5 font-semibold border ${
                              item.is_active
                                ? "bg-green-50 text-green-800 border-green-300"
                                : "bg-[#F4F2EC] text-[#5C6573] border-[#D9D3C4]"
                            }`}
                          >
                            {item.is_active ? "Active" : "Hidden"}
                          </button>
                          <button
                            onClick={() => {
                              if (item.id) handleDeleteAnnouncement(item.id);
                            }}
                            className="text-[#7A828E] hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      <h3 className="mt-3 text-base font-bold text-[#0F2747]">{item.title}</h3>
                      <p className="mt-1 text-xs text-[#5C6573] flex items-center gap-1">
                        <Calendar size={13} /> {item.date}
                      </p>

                      {item.description && (
                        <p className="mt-3 text-xs text-[#2E3A4D] leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E3DED2] flex items-center justify-between text-xs text-[#5C6573]">
                      <span>Target: {item.href && item.href !== "/news" ? item.href : "Notice Detail Popup (No Redirect)"}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* FACULTY */}
        {activeTab === "faculty" && <FacultyManager notify={setNotification} />}

        {/* TAB 3: PHOTO GALLERY MANAGEMENT */}
        {activeTab === "gallery" && (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tight text-[#0F2747]">School Photo Gallery Management</h2>
                <p className="text-xs text-[#5C6573]">
                  Upload new photos, edit details, or delete pictures displayed in the school gallery.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={loadGalleryData}
                  disabled={loadingGallery}
                  className="inline-flex items-center gap-1.5 border border-[#D9D3C4] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#2E3A4D] transition hover:bg-[#F4F2EC] disabled:opacity-50"
                  title="Refresh gallery photos"
                >
                  <RefreshCw size={16} className={loadingGallery ? "animate-spin" : ""} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>

                <button
                  onClick={() => setShowAddPhoto(!showAddPhoto)}
                  className="inline-flex items-center gap-2 bg-[#C89B3C] px-4 py-2.5 text-sm font-bold text-[#0F2747] shadow-lg transition hover:bg-[#E4C06A]"
                >
                  <Plus size={18} />
                  {showAddPhoto ? "Close Form" : "Add / Upload Photo"}
                </button>
              </div>
            </div>

            {/* Add / Upload Photo Form */}
            {showAddPhoto && (
              <form
                onSubmit={handleAddPhoto}
                className="border-t-4 border-[#C89B3C] bg-white p-6 space-y-5 shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-[#E3DED2] pb-3">
                  <h3 className="text-base font-black uppercase tracking-tight text-[#0F2747] flex items-center gap-2">
                    <FileImage size={18} className="text-[#A87B22]" />
                    Upload / Add New Picture
                  </h3>

                  {/* Toggle Upload Mode */}
                  <div className="flex items-center gap-1 bg-[#F4F2EC] p-1 border border-[#E3DED2] text-xs">
                    <button
                      type="button"
                      onClick={() => setUploadMode("file")}
                      className={`px-3 py-1 font-bold transition ${
                        uploadMode === "file"
                          ? "bg-[#0F2747] text-white"
                          : "text-[#5C6573] hover:text-[#0F2747]"
                      }`}
                    >
                      File Upload
                    </button>
                    <button
                      type="button"
                      onClick={() => setUploadMode("url")}
                      className={`px-3 py-1 font-bold transition ${
                        uploadMode === "url"
                          ? "bg-[#0F2747] text-white"
                          : "text-[#5C6573] hover:text-[#0F2747]"
                      }`}
                    >
                      External URL
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#2E3A4D]">
                      Photo Title / Caption *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sports Day Opening Ceremony"
                      value={photoTitle}
                      onChange={(e) => setPhotoTitle(e.target.value)}
                      className="w-full border border-[#D9D3C4] bg-white p-2.5 text-sm text-[#0F2747] outline-none focus:border-[#0F2747]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#2E3A4D]">
                      Gallery Category *
                    </label>
                    <select
                      value={photoCategory}
                      onChange={(e) => setPhotoCategory(e.target.value)}
                      className="w-full border border-[#D9D3C4] bg-white p-2.5 text-sm text-[#0F2747] outline-none focus:border-[#0F2747]"
                    >
                      <option value="Annual Function">Annual Function</option>
                      <option value="Assembly">Assembly</option>
                      <option value="Celebrations">Celebrations</option>
                      <option value="Classroom">Classroom</option>
                      <option value="School Trip">School Trip</option>
                      <option value="Session 2024-25">Session 2024-25</option>
                      <option value="Sports">Sports</option>
                      <option value="General">General / Campus</option>
                    </select>
                  </div>

                  {uploadMode === "file" ? (
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-[#2E3A4D]">
                        Choose Image File (JPG, PNG, WebP) *
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        required={uploadMode === "file"}
                        onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                        className="w-full cursor-pointer border border-[#D9D3C4] bg-white p-2.5 text-sm text-[#2E3A4D] file:mr-4 file: file:border-0 file:bg-[#0F2747] file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#17365F]"
                      />
                    </div>
                  ) : (
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-[#2E3A4D]">
                        Direct Image Web URL *
                      </label>
                      <input
                        type="url"
                        required={uploadMode === "url"}
                        placeholder="https://images.unsplash.com/... or https://..."
                        value={photoUrlInput}
                        onChange={(e) => setPhotoUrlInput(e.target.value)}
                        className="w-full border border-[#D9D3C4] bg-white p-2.5 text-sm text-[#0F2747] outline-none focus:border-[#0F2747]"
                      />
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddPhoto(false)}
                    className="border border-[#D9D3C4] bg-white px-4 py-2 text-sm font-semibold text-[#2E3A4D] hover:bg-[#F4F2EC]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploadingPhoto}
                    className="inline-flex items-center gap-2 bg-[#C89B3C] px-5 py-2 text-sm font-bold text-[#0F2747] shadow hover:bg-[#E4C06A] disabled:opacity-50"
                  >
                    <Upload size={16} />
                    {uploadingPhoto ? "Uploading Photo..." : "Save to Gallery"}
                  </button>
                </div>
              </form>
            )}

            {/* Category Filter & Photo Count Bar */}
            <div className="flex flex-col gap-3 border border-[#E3DED2] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-[#5C6573]">Category Filter:</span>
                <select
                  value={galleryCategoryFilter}
                  onChange={(e) => setGalleryCategoryFilter(e.target.value)}
                  className="border border-[#D9D3C4] bg-white px-3 py-1.5 text-sm text-[#1C2430] outline-none focus:border-[#0F2747]"
                >
                  <option value="ALL">All Categories ({galleryPhotos.length})</option>
                  <option value="Annual Function">Annual Function</option>
                  <option value="Assembly">Assembly</option>
                  <option value="Celebrations">Celebrations</option>
                  <option value="Classroom">Classroom</option>
                  <option value="School Trip">School Trip</option>
                  <option value="Session 2024-25">Session 2024-25</option>
                  <option value="Sports">Sports</option>
                  <option value="General">General / Campus</option>
                </select>
              </div>

              <p className="text-xs text-[#5C6573] font-medium">
                Showing {filteredGalleryPhotos.length} uploaded photo(s)
              </p>
            </div>

            {/* Photos Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filteredGalleryPhotos.length === 0 ? (
                <div className="col-span-full border border-[#E3DED2] bg-white py-12 text-center text-[#7A828E]">
                  <ImageIcon size={40} className="mx-auto mb-3 opacity-40" />
                  <p className="text-sm font-semibold">No uploaded pictures found in this category.</p>
                  <p className="text-xs mt-1 text-[#7A828E]">
                    Click &quot;Add / Upload Photo&quot; above to add your first picture.
                  </p>
                </div>
              ) : (
                filteredGalleryPhotos.map((photo) => (
                  <div
                    key={photo.id}
                    className="group relative flex flex-col justify-between overflow-hidden border border-[#E3DED2] bg-white shadow-md transition hover:border-[#C89B3C]"
                  >
                    {/* Image Box */}
                    <div className="relative aspect-video w-full overflow-hidden bg-[#F4F2EC]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.src}
                        alt={photo.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 bg-[#0F2747]/90 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#E4C06A]">
                        {photo.category}
                      </span>

                      <button
                        onClick={() => {
                          if (photo.id) handleDeletePhoto(photo.id, photo.storage_path);
                        }}
                        className="absolute top-2 right-2 bg-white/90 p-2 text-red-700 opacity-90 transition hover:bg-red-600 hover:!text-white hover:opacity-100"
                        title="Delete picture"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    {/* Footer Info */}
                    <div className="p-3.5">
                      <h4 className="text-sm font-bold text-[#0F2747] line-clamp-1">{photo.title}</h4>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-[#5C6573]">
                        <span>
                          {photo.created_at
                            ? new Date(photo.created_at).toLocaleDateString()
                            : "Recent"}
                        </span>
                        <a
                          href={photo.src}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[#A87B22] hover:underline"
                        >
                          View Full <ExternalLink size={10} />
                        </a>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: DATABASE SETUP & SQL HELPER */}
        {activeTab === "database" && (
          <div className="space-y-6">
            <div className="border border-[#E3DED2] bg-white p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-2xl font-black uppercase tracking-tight text-[#0F2747]">Supabase SQL Schema & Setup</h2>
                  <p className="mt-1 text-xs text-[#5C6573]">
                    To enable database persistence, run this SQL script in your Supabase SQL Editor.
                  </p>
                </div>

                <button
                  onClick={handleCopySql}
                  className="inline-flex items-center gap-2 bg-[#C89B3C] px-4 py-2.5 text-sm font-bold text-[#0F2747] shadow transition hover:bg-[#E4C06A]"
                >
                  {copiedSql ? <Check size={18} /> : <Copy size={18} />}
                  {copiedSql ? "Copied SQL to Clipboard!" : "Copy SQL Script"}
                </button>
              </div>

              {/* Instructions Steps */}
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="border border-[#E3DED2] bg-[#F4F2EC] p-4">
                  <span className="flex h-7 w-7 items-center justify-center bg-[#0F2747] text-xs font-black text-[#E4C06A] mb-2">
                    1
                  </span>
                  <h4 className="text-sm font-bold text-[#0F2747]">Open Supabase Dashboard</h4>
                  <p className="mt-1 text-xs text-[#5C6573]">
                    Go to your Supabase project (e.g. <code>myjcflntkayqzvfrvvta</code>) &amp; click <strong>SQL Editor</strong>.
                  </p>
                </div>

                <div className="border border-[#E3DED2] bg-[#F4F2EC] p-4">
                  <span className="flex h-7 w-7 items-center justify-center bg-[#0F2747] text-xs font-black text-[#E4C06A] mb-2">
                    2
                  </span>
                  <h4 className="text-sm font-bold text-[#0F2747]">Paste and Click Run</h4>
                  <p className="mt-1 text-xs text-[#5C6573]">
                    Paste the SQL script below into a new query and click the <strong>Run</strong> button.
                  </p>
                </div>

                <div className="border border-[#E3DED2] bg-[#F4F2EC] p-4">
                  <span className="flex h-7 w-7 items-center justify-center bg-[#0F2747] text-xs font-black text-[#E4C06A] mb-2">
                    3
                  </span>
                  <h4 className="text-sm font-bold text-[#0F2747]">All Set!</h4>
                  <p className="mt-1 text-xs text-[#5C6573]">
                    All website submissions and announcements will immediately sync in real-time.
                  </p>
                </div>
              </div>

              {/* SQL Code Preview */}
              <div className="mt-6 border-t-4 border-[#C89B3C] bg-[#0B1D36] p-4">
                <div className="mb-2 flex items-center justify-between font-mono text-xs text-[#0F2747]/60">
                  <span>supabase_schema.sql</span>
                  <span>PostgreSQL / Supabase</span>
                </div>
                <pre className="max-h-96 overflow-y-auto text-xs text-[#E4C06A] font-mono leading-relaxed select-all">
                  {SUPABASE_SQL_SCHEMA}
                </pre>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
