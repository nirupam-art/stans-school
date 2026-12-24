"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRight } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Photo banner at the top of every inner page: breadcrumb, a small
 * eyebrow, a big two-tone title and a gold rule, over a navy-tinted photo.
 */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  intro,
  image,
  imagePosition = "center",
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  intro?: string;
  image: string;
  imagePosition?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ph-in", { y: 50, opacity: 0, duration: 1, ease: "power4.out", stagger: 0.12, delay: 0.15 });
        gsap.from(".ph-rule", { scaleX: 0, duration: 0.9, ease: "power3.out", delay: 0.45 });
        gsap.from(".ph-img", { scale: 1.15, duration: 2.2, ease: "power2.out" });
        gsap.to(".ph-copy", {
          yPercent: -30,
          opacity: 0,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="relative flex min-h-[560px] items-end overflow-hidden bg-[#0F2747] md:min-h-[640px]">
      <div className="ph-img absolute inset-0">
        <Image src={image} alt="" fill sizes="100vw" loading="eager" className="object-cover" style={{ objectPosition: imagePosition }} />
      </div>
      <div className="absolute inset-0 bg-[#0F2747]/65" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F2747] via-[#0F2747]/30 to-[#0F2747]/60" />

      <div className="ph-copy relative mx-auto w-full max-w-[1180px] px-5 pb-16 pt-52 md:pb-20">
        <nav aria-label="Breadcrumb" className="ph-in">
          <ol className="flex items-center gap-2 text-sm font-semibold text-white/75">
            <li>
              <Link href="/" className="hover:text-[#E4C06A]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="text-[#E4C06A]">
              {eyebrow}
            </li>
          </ol>
        </nav>
        <h1 className="ph-in mt-6 text-[clamp(2.6rem,7.5vw,6.5rem)] font-black uppercase leading-[0.92] tracking-tight text-white">
          {title}
          {highlight && <span className="block pl-[0.5em] text-[#E4C06A]">{highlight}</span>}
        </h1>
        <div className="ph-rule mt-6 h-[6px] w-32 origin-left bg-[#C89B3C]" />
        {intro && <p className="ph-in mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{intro}</p>}
      </div>
    </section>
  );
}
