"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Bell, CalendarDays, X } from "lucide-react";
import { getAnnouncements, type AnnouncementRecord } from "@/lib/supabase";
import { sampleNews } from "@/lib/sampleNews";

const MAX_ITEMS = 3;
const FIRST_DELAY = 2500; // ms after page load before the first notice
const GAP = 1200; // ms between one notice leaving and the next arriving
const SHOW_SECONDS = 7; // how long each notice stays (paused while hovered)
const SEEN_KEY = "stans-news-toast-seen";

/**
 * Homepage news pop-up: the latest notices slide in one at a time, each with a gold countdown bar,
 * then vanish. It only shows over the hero and waits while the visitor is further down. Hover pauses it, ✕ dismisses it, and it shows once per browser session.
 * Must render outside SmoothScroll (it is position: fixed).
 */
export default function NewsToast() {
  const [items, setItems] = useState<AnnouncementRecord[]>(sampleNews.slice(0, MAX_ITEMS));
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [onHero, setOnHero] = useState(true);
  const finished = useRef(false);
  const reduce = useReducedMotion();

  // Load live notices from Supabase; keep the samples if there are none.
  useEffect(() => {
    let cancelled = false;
    getAnnouncements().then((res) => {
      if (!cancelled && res.success && res.data.length > 0) setItems(res.data.slice(0, MAX_ITEMS));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Start once per session, after a short delay.
  useEffect(() => {
    const t = window.setTimeout(() => {
      try {
        if (sessionStorage.getItem(SEEN_KEY)) return;
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* storage blocked: just show it */
      }
      setVisible(true);
    }, FIRST_DELAY);
    return () => window.clearTimeout(t);
  }, []);

  // Only show over the hero: hide once its bottom edge has scrolled up to about the pop-up's height.
  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setOnHero(entry.isIntersecting), {
      rootMargin: "-55% 0px 0px 0px",
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const dismiss = () => {
    finished.current = true;
    setVisible(false);
  };

  // After a notice has left, bring in the next one (or stop).
  const onExitComplete = () => {
    if (finished.current || index + 1 >= items.length) {
      finished.current = true;
      return;
    }
    window.setTimeout(() => {
      setIndex((i) => i + 1);
      setPaused(false);
      setVisible(true);
    }, GAP);
  };

  const item = items[Math.min(index, items.length - 1)];
  const href = item?.href && item.href !== "" ? item.href : "/news";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-4 top-[150px] z-[45] flex justify-end transition-[opacity,visibility] duration-300 sm:inset-x-auto sm:right-6 lg:top-[164px] ${
        onHero ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <AnimatePresence onExitComplete={onExitComplete}>
        {visible && item && (
          <motion.article
            key={index}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: 80 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className="pointer-events-auto relative w-full overflow-hidden border-l-[6px] border-[#C89B3C] bg-white shadow-[0_24px_60px_rgba(11,29,54,0.35)] sm:w-[320px]"
          >
            {/* Header strip */}
            <div className="flex items-center justify-between bg-[#0F2747] py-2 pl-4 pr-1">
              <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#E4C06A]">
                <span className="relative flex h-6 w-6 items-center justify-center bg-[#C89B3C] text-[#0F2747]">
                  <Bell size={13} aria-hidden="true" />
                  <span aria-hidden="true" className="absolute inset-0 animate-ping bg-[#C89B3C] opacity-40" />
                </span>
                Latest News
                {items.length > 1 && (
                  <span className="font-bold tracking-wider text-white/60">
                    {index + 1}/{items.length}
                  </span>
                )}
              </p>
              <button
                type="button"
                onClick={dismiss}
                aria-label="Close news"
                className="flex h-10 w-10 items-center justify-center text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="px-5 pb-4 pt-3.5">
              <div className="flex flex-wrap items-center gap-2">
                {item.tag && (
                  <span className="bg-[#0F2747] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#E4C06A]">
                    {item.tag}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5C6573]">
                  <CalendarDays size={13} className="text-[#A87B22]" aria-hidden="true" />
                  {item.date}
                </span>
              </div>
              <h3 className="mt-2.5 line-clamp-2 text-base font-black uppercase leading-tight tracking-tight text-[#0F2747]">
                {item.title}
              </h3>
              <Link
                href={href}
                className="group mt-3 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#A87B22] hover:text-[#0F2747]"
              >
                Read More <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>

            {/* Countdown bar: when it finishes, the notice leaves */}
            <div className="h-[4px] bg-[#F4F2EC]">
              <div
                className="news-countdown h-full origin-left bg-[#C89B3C]"
                style={{ animationDuration: `${SHOW_SECONDS}s`, animationPlayState: paused || !onHero ? "paused" : "running" }}
                onAnimationEnd={() => setVisible(false)}
              />
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
