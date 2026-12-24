"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Search,
  ArrowRight,
  ExternalLink,
  X,
  FileText,
  Tag,
} from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import PageHero from "@/components/site/PageHero";
import Footer from "@/components/Footer";
import { getAnnouncements, AnnouncementRecord } from "@/lib/supabase";
import { sampleNews } from "@/lib/sampleNews";

const defaultSampleNews = sampleNews;

export default function NewsPage() {
  const [newsItems, setNewsItems] = useState<AnnouncementRecord[]>(defaultSampleNews);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedNotice, setSelectedNotice] = useState<AnnouncementRecord | null>(null);

  useEffect(() => {
    async function fetchNews() {
      setLoading(true);
      const res = await getAnnouncements();
      if (res.success && res.data && res.data.length > 0) {
        setNewsItems(res.data);
      }
      setLoading(false);
    }
    fetchNews();
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    set.add("All");
    newsItems.forEach((item) => {
      if (item.tag) set.add(item.tag);
    });
    return Array.from(set);
  }, [newsItems]);

  const filteredNews = useMemo(() => {
    return newsItems.filter((item) => {
      const matchSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description &&
          item.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.tag && item.tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.date.toLowerCase().includes(searchQuery.toLowerCase());

      const matchCategory =
        selectedCategory === "All" ||
        (item.tag && item.tag.toLowerCase() === selectedCategory.toLowerCase());

      return matchSearch && matchCategory;
    });
  }, [newsItems, searchQuery, selectedCategory]);

  return (
    <>
      {/* No smooth-scroll wrapper here: the notice popup needs normal page scrolling. */}
      <SiteHeader />

      <main className="min-h-screen bg-[#F4F2EC] pb-24">
        <PageHero
          eyebrow="News"
          title="News &"
          highlight="Notices"
          intro="Official school circulars, academic schedules, events, holidays and admissions notices from St. An's Secondary School."
          image="/home/assembly-wide.jpg"
        />

        {/* Search & filter */}
        <section className="mx-auto max-w-[1180px] px-5 pt-16">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative block flex-1 lg:max-w-md">
              <span className="sr-only">Search notices</span>
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5C6573]" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search notices, events or keywords…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 w-full border-2 border-[#D9D3C4] bg-white pl-11 pr-4 text-[#0F2747] outline-none transition focus:border-[#0F2747]"
              />
            </label>
            <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0" role="group" aria-label="Filter by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`h-12 shrink-0 border-2 px-5 text-sm font-extrabold uppercase tracking-wider transition-colors ${
                    selectedCategory === category
                      ? "border-[#0F2747] bg-[#0F2747] text-white"
                      : "border-[#D9D3C4] bg-white text-[#0F2747] hover:border-[#C89B3C] hover:text-[#A87B22]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Notices */}
        <section className="mx-auto max-w-[1180px] px-5 pt-10">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="h-10 w-10 animate-spin border-4 border-[#C89B3C] border-t-transparent" role="status" aria-label="Loading notices" />
            </div>
          ) : filteredNews.length === 0 ? (
            <div className="bg-white py-16 text-center">
              <FileText size={44} className="mx-auto mb-3 text-[#C89B3C]" aria-hidden="true" />
              <h2 className="text-2xl font-black uppercase tracking-tight text-[#0F2747]">No notices found</h2>
              <p className="mt-2 text-[#5C6573]">Try a different keyword or reset the category filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="mt-6 inline-flex h-12 items-center bg-[#0F2747] px-6 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#17365F]"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredNews.map((item, index) => (
                <motion.li
                  key={item.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedNotice(item)}
                    className="group flex h-full w-full flex-col border-t-[5px] border-[#C89B3C] bg-white p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(15,39,71,0.12)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5C6573]">
                        <Calendar size={15} className="text-[#A87B22]" aria-hidden="true" />
                        {item.date}
                      </span>
                      {item.tag && (
                        <span className="inline-flex items-center gap-1 bg-[#0F2747] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E4C06A]">
                          <Tag size={11} aria-hidden="true" /> {item.tag}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-5 text-xl font-black uppercase leading-tight tracking-tight text-[#0F2747] group-hover:text-[#A87B22]">
                      {item.title}
                    </h2>
                    {item.description && <p className="mt-3 line-clamp-3 leading-relaxed text-[#2E3A4D]">{item.description}</p>}
                    <span className="mt-auto flex items-center justify-between pt-6 text-sm font-extrabold uppercase tracking-wider text-[#0F2747]">
                      <span className="inline-flex items-center gap-2">
                        Read Notice <ArrowRight size={15} className="transition group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                      {item.href && item.href !== "/news" && <ExternalLink size={15} className="text-[#5C6573]" aria-hidden="true" />}
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>
          )}
        </section>

        {/* Notice popup */}
        <AnimatePresence>
          {selectedNotice && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedNotice(null)}
              className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1D36]/80 p-4 backdrop-blur-sm"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="notice-title"
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-xl border-t-[6px] border-[#C89B3C] bg-white p-7 sm:p-9"
              >
                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  aria-label="Close notice"
                  className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center text-[#0F2747] transition hover:bg-[#F4F2EC]"
                >
                  <X size={20} />
                </button>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5C6573]">
                    <Calendar size={15} className="text-[#A87B22]" aria-hidden="true" />
                    {selectedNotice.date}
                  </span>
                  {selectedNotice.tag && (
                    <span className="bg-[#0F2747] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#E4C06A]">{selectedNotice.tag}</span>
                  )}
                </div>
                <h2 id="notice-title" className="mt-4 pr-10 text-2xl font-black uppercase leading-tight tracking-tight text-[#0F2747]">
                  {selectedNotice.title}
                </h2>
                <div className="mt-5 max-h-72 overflow-y-auto pr-2 leading-relaxed text-[#2E3A4D]">
                  {selectedNotice.description || "No further details provided for this notice."}
                </div>
                <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#E3DED2] pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedNotice(null)}
                    className="h-12 border-2 border-[#0F2747] px-6 text-sm font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#0F2747] hover:text-white"
                  >
                    Close
                  </button>
                  {selectedNotice.href && (
                    <Link
                      href={selectedNotice.href}
                      className="inline-flex h-12 items-center gap-2 bg-[#C89B3C] px-6 text-sm font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#E4C06A]"
                    >
                      Open Link <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </>
  );
}
