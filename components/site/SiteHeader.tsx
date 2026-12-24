"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { FaInstagram, FaYoutube } from "react-icons/fa";

const leftLinks = [
  { name: "About", href: "/about" },
  { name: "Facilities", href: "/facilities" },
  { name: "Faculty", href: "/faculty" },
];

const rightLinks = [
  { name: "Gallery", href: "/gallery" },
  { name: "News", href: "/news" },
  { name: "Contact", href: "/contact" },
];

const allLinks = [...leftLinks, { name: "Admissions", href: "/admissions" }, ...rightLinks];

/** Shield shape shared by the hanging crest badge. */

export default function SiteHeader() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const [scrolled, setScrolled] = useState(false);
  const [showBar, setShowBar] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkColor = scrolled ? "text-[#0F2747]" : "text-white";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement bar */}
      {showBar && (
        <div className="relative flex items-center justify-center bg-[#E4C06A] px-10 py-2 text-center text-xs font-semibold text-[#0F2747] sm:text-sm">
          <span>
            Admissions open for 2026–27 —{" "}
            <Link href="/admissions" className="font-extrabold underline underline-offset-2 hover:text-[#17365F]">
              Apply today!
            </Link>
          </span>
          <button
            type="button"
            onClick={() => setShowBar(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded hover:bg-black/10"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Utility bar */}
      <div className="hidden h-10 items-center justify-between bg-[#0F2747] pl-5 text-[13px] text-white/85 lg:flex">
        <a href="tel:+918003616345" className="flex items-center gap-2 hover:text-[#E4C06A]">
          <Phone size={14} /> +91 80036 16345
        </a>
        <span className="tracking-wide">Est. 2010 · Play Group to Class X · RBSE · Jalore</span>
        <div className="flex h-full items-center">
          <a href="https://www.youtube.com/@Schoolstans" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex h-full w-10 items-center justify-center hover:text-[#E4C06A]">
            <FaYoutube size={16} />
          </a>
          <a href="https://www.instagram.com/schoolstans/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="mr-3 flex h-full w-10 items-center justify-center hover:text-[#E4C06A]">
            <FaInstagram size={16} />
          </a>
          <Link href="/admissions" className="flex h-12 items-center self-start bg-[#C89B3C] px-7 text-sm font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#E4C06A]">
            Apply
          </Link>
        </div>
      </div>

      {/* Main nav */}
      <nav
        aria-label="Main"
        className={`relative transition-all duration-500 ${
          scrolled ? "bg-white shadow-[0_8px_30px_rgba(15,39,71,0.12)]" : "bg-gradient-to-b from-[#0F2747]/70 to-transparent"
        }`}
      >
        <div className="mx-auto grid h-[72px] max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-5">
          <div>
          <ul className="hidden items-center gap-10 lg:flex">
            {leftLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined}
                  className={`border-b-[3px] pb-1 text-sm font-bold uppercase tracking-wider transition-colors hover:text-[#C89B3C] ${isActive(l.href) ? "border-[#C89B3C]" : "border-transparent"} ${linkColor}`}>
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
          </div>

          {/* Hanging crest badge */}
          <Link href="/" aria-label="St. An's School home" className="relative z-10 -mb-12 mt-2 self-start justify-self-center">
            <Image
              src="/crest.png"
              alt=""
              width={520}
              height={495}
              preload
              className={`h-auto drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)] transition-all duration-500 hover:scale-105 ${scrolled ? "w-[92px]" : "w-[124px]"}`}
            />
          </Link>

          <div className="flex items-center justify-end gap-10">
            <ul className="hidden items-center gap-10 lg:flex">
              {rightLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined}
                  className={`border-b-[3px] pb-1 text-sm font-bold uppercase tracking-wider transition-colors hover:text-[#C89B3C] ${isActive(l.href) ? "border-[#C89B3C]" : "border-transparent"} ${linkColor}`}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={`flex h-11 w-11 items-center justify-center lg:hidden ${linkColor}`}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-[#0F2747] px-6 pb-10 pt-6 text-white lg:hidden">
          <div className="flex justify-end">
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center">
              <X size={28} />
            </button>
          </div>
          <ul className="mt-6 flex flex-col gap-1">
            {[{ name: "Home", href: "/" }, ...allLinks].map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} aria-current={isActive(l.href) && l.href !== "/" ? "page" : undefined}
                  className={`block border-b border-white/10 py-4 text-2xl font-extrabold uppercase tracking-wide hover:text-[#E4C06A] ${l.href !== "/" && isActive(l.href) ? "text-[#E4C06A]" : ""}`}>
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
          <a href="tel:+918003616345" className="mt-auto flex items-center gap-2 text-white/80">
            <Phone size={16} /> +91 80036 16345
          </a>
        </div>
      )}
    </header>
  );
}
