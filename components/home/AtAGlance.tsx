"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap, School, Users, Trophy, BookOpen, Medal, type LucideIcon } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Fact = { icon: LucideIcon; value: string; count?: number; suffix?: string; label: string };

const facts: Fact[] = [
  { icon: Users, value: "1200+", count: 1200, suffix: "+", label: "Students from Nursery to Class X" },
  { icon: GraduationCap, value: "60+", count: 60, suffix: "+", label: "Dedicated teachers and mentors" },
  { icon: Medal, value: "100%", count: 100, suffix: "%", label: "Board examination results" },
  { icon: School, value: "Since 2010", label: "15+ years of education in Jalore" },
  { icon: BookOpen, value: "RBSE", label: "Rajasthan Board affiliated" },
  { icon: Trophy, value: "Sports", label: "Athletics, games and Krida Mahakumbh" },
];

const shield = "polygon(0 0, 100% 0, 100% 78%, 50% 100%, 0 78%)";

export default function AtAGlance() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".glance-item", {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: "top 65%" },
        });
        // Count-up for numeric facts
        ref.current!.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          const end = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const obj = { v: 0 };
          gsap.to(obj, {
            v: end,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
            onUpdate: () => {
              el.textContent = Math.round(obj.v).toLocaleString("en-IN") + suffix;
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="relative px-5 py-4 md:px-10">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden bg-[#0F2747] px-6 pb-20 pt-6 md:px-12">
        <div aria-hidden="true" className="absolute inset-0" data-speed="0.85">
          <Image src="/home/assembly-standing.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25" />
        </div>
        <div className="absolute inset-0 bg-[#0F2747]/70" />

        <div className="relative">
          <div className="flex justify-center">
            <h2 className="border-b-[5px] border-[#C89B3C] pb-1 pt-10 text-[clamp(2.4rem,5vw,4rem)] font-black uppercase tracking-tight text-white">
              At a Glance
            </h2>
          </div>

          <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((f) => (
              <li key={f.label} className="glance-item flex flex-col items-center text-center">
                <div className="bg-[#C89B3C] p-[3px]" style={{ clipPath: shield }}>
                  <div className="flex h-[84px] w-[74px] items-start justify-center bg-white pt-4" style={{ clipPath: shield }}>
                    <f.icon size={36} strokeWidth={1.6} className="text-[#0F2747]" aria-hidden="true" />
                  </div>
                </div>
                <p
                  className="mt-5 text-[clamp(2rem,3.4vw,2.8rem)] font-extrabold text-[#E4C06A]"
                  data-count={f.count}
                  data-suffix={f.suffix}
                >
                  {f.value}
                </p>
                <p className="mt-2 text-lg text-white/90">{f.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
