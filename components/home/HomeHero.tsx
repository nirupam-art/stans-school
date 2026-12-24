"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const slides = [
  { src: "/home/assembly-wide.jpg", alt: "Students lined up for morning assembly on the school ground, with the Jalore hills behind" },
  { src: "/hero-images/student2.jpg", alt: "A row of St. An's students in uniform with arms folded" },
  { src: "/home/assembly-seated.jpg", alt: "Hundreds of students seated on the ground during assembly" },
];

const tiles = [
  { label: "Admissions", href: "/admissions" },
  { label: "Campus Tour", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function HomeHero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const root = useRef<HTMLElement>(null);

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + slides.length) % slides.length), []);

  // Auto-advance; never starts by itself for reduced-motion visitors.
  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [playing, next]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Entrance
        gsap.from(".hero-line", { yPercent: 110, opacity: 0, duration: 1.1, ease: "power4.out", stagger: 0.15, delay: 0.2 });
        gsap.from(".hero-rule", { scaleX: 0, duration: 1, ease: "power3.out", delay: 0.5 });
        gsap.from(".hero-tile", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.7 });

        // Scroll: headline drifts up and fades as the hero leaves
        gsap.to(".hero-copy", {
          yPercent: -35,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 30%", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="home" className="relative h-[100svh] min-h-[860px] overflow-hidden bg-[#0F2747]">
      {slides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            sizes="100vw"
            loading={i === 0 ? "eager" : "lazy"}
            className={`object-cover ${i === index ? "motion-safe:animate-[kenburns_9s_ease-out_forwards]" : ""}`}
          />
        </div>
      ))}

      {/* Navy tint */}
      <div className="absolute inset-0 bg-[#0F2747]/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F2747] via-transparent to-[#0F2747]/40" />

      <div className="hero-copy relative z-10 flex h-full flex-col items-center justify-center px-5 pb-[270px] pt-[200px] text-center md:pb-[210px] text-white">
        <div className="overflow-hidden">
          <p className="hero-line text-[clamp(2rem,6vw,5rem)] font-semibold uppercase leading-none tracking-wide">Shaping Minds</p>
        </div>
        <div className="hero-rule mt-4 h-[6px] w-[min(70vw,560px)] origin-center bg-[#C89B3C]" />
        <div className="overflow-hidden pb-2">
          <h1 className="hero-line mt-4 text-[clamp(2.6rem,8vw,7rem)] font-black uppercase leading-[0.95] tracking-tight">
            Building Character
          </h1>
        </div>
        <p className="hero-line mt-6 max-w-xl text-base font-medium text-white/85 sm:text-lg">
          St. An&apos;s Secondary School, Jalore — Play Group to Class X since 2010.
        </p>
      </div>

      {/* Quick-action tiles */}
      <div className="absolute inset-x-0 bottom-0 z-20 mx-auto max-w-[1180px] px-5 pb-16">
        <ul className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-4">
          {tiles.map((t) => (
            <li key={t.href} className="hero-tile">
              <Link
                href={t.href}
                className="flex h-16 items-center justify-center bg-[#C89B3C] text-base font-extrabold uppercase tracking-wider text-[#0F2747] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E4C06A] sm:h-20 sm:text-xl"
              >
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center justify-between text-white">
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="flex h-11 w-11 items-center justify-center hover:text-[#E4C06A]">
            {playing ? <Pause size={22} /> : <Play size={22} />}
          </button>
          <div className="flex gap-2">
            <button type="button" onClick={prev} aria-label="Previous photo" className="flex h-11 w-11 items-center justify-center hover:text-[#E4C06A]">
              <ArrowLeft size={24} />
            </button>
            <button type="button" onClick={next} aria-label="Next photo" className="flex h-11 w-11 items-center justify-center hover:text-[#E4C06A]">
              <ArrowRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
