"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionIntro from "@/components/site/SectionIntro";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const timeline = [
  { year: "2010", title: "School Established", description: "St. An's Secondary School began its journey with a vision of quality education." },
  { year: "2013", title: "Academic Growth", description: "The school expanded its academic programs and strengthened its teaching standards." },
  { year: "2016", title: "Science Education", description: "Science laboratories were enhanced to encourage practical learning." },
  { year: "2022", title: "Modern Learning", description: "Technology and smart teaching methods became an integral part of classrooms." },
  { year: "Today", title: "Growing Every Year", description: "Continuing our commitment to academic excellence and holistic development." },
];

/** Vertical timeline; the gold line draws itself as you scroll and each milestone slides in. */
export default function Timeline() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".tl-line", {
          scaleY: 0,
          ease: "none",
          scrollTrigger: { trigger: ".tl-list", start: "top 70%", end: "bottom 60%", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>(".tl-item").forEach((el) => {
          gsap.from(el, { x: 60, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="bg-white px-5 py-24 md:py-32">
      <div className="mx-auto max-w-[1180px]">
        <div>
          <SectionIntro eyebrow="Our Journey" title="Milestones" highlight="Since 2010" />
        </div>

        <div className="tl-list relative mt-16 md:ml-24">
          <div aria-hidden="true" className="tl-line absolute bottom-2 left-[11px] top-2 w-[3px] origin-top bg-[#C89B3C]" />
          <ol className="pl-12">
          {timeline.map((t) => (
            <li key={t.title} className="tl-item relative grid gap-x-10 pb-14 last:pb-0 md:grid-cols-[180px_1fr]">
              <span aria-hidden="true" className="absolute -left-12 top-2 h-6 w-6 rotate-45 border-[3px] border-[#C89B3C] bg-[#0F2747]" />
              <p className="text-5xl font-black leading-none tracking-tight text-[#A87B22]">{t.year}</p>
              <div>
              <h3 className="mt-2 text-2xl md:mt-0 font-extrabold uppercase tracking-tight text-[#0F2747]">{t.title}</h3>
              <p className="mt-2 max-w-xl text-lg leading-relaxed text-[#2E3A4D]">{t.description}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
