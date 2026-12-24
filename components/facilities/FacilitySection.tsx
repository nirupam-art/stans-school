"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { facilities } from "./FacilitiesData";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** One facility: photo (or navy icon panel) beside its text; wipes open and slides in on scroll. */
export default function FacilitySection({ index, reverse = false }: { index: number; reverse?: boolean }) {
  const facility = facilities[index];
  const ref = useRef<HTMLDivElement>(null);
  const Icon = facility.icon;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 72%" } });
        tl.from(".fs-media", { clipPath: reverse ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", duration: 1.1, ease: "power3.inOut" }).from(
          ".fs-text > *",
          { x: reverse ? -50 : 50, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 },
          "-=0.6"
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`px-5 py-14 md:py-20 ${index % 2 ? "bg-white" : "bg-[#F4F2EC]"}`}>
      <div className={`mx-auto flex max-w-[1180px] flex-col gap-12 lg:items-center ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
        <div className="fs-media relative aspect-[4/3] w-full overflow-hidden lg:w-[54%]">
          {facility.image ? (
            <Image src={facility.image} alt={facility.imageAlt ?? ""} fill sizes="(min-width:1024px) 620px, 100vw" className="scale-[1.06] object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center bg-[#0F2747]">
              <Icon size={120} strokeWidth={1} className="text-[#E4C06A]" aria-hidden="true" />
            </div>
          )}
          <span className="absolute left-0 top-0 bg-[#C89B3C] px-5 py-3 text-xl font-black text-[#0F2747]">0{index + 1}</span>
        </div>

        <div className="fs-text w-full lg:w-[46%]">
          <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-black uppercase leading-[0.95] tracking-tight text-[#0F2747]">{facility.title}</h2>
          <div className="mt-5 h-[5px] w-24 bg-[#C89B3C]" />
          <p className="mt-6 text-lg leading-relaxed text-[#2E3A4D]">{facility.description}</p>
          <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {facility.features.map((f) => (
              <li key={f} className="flex items-center gap-3 font-bold text-[#0F2747]">
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rotate-45 bg-[#C89B3C]" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
