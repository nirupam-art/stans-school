"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type Line = { text: string; style: "solid" | "outline"; indent?: boolean };

/**
 * Big stacked heading. "outline" lines start as a gold stroke and fill
 * with gold as they scroll into view; every line slides in from the left.
 * Without motion the lines simply show filled.
 */
export default function RevealHeading({
  lines,
  as: Tag = "h2",
  dark = false,
  className = "",
}: {
  lines: Line[];
  as?: "h1" | "h2";
  dark?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const solid = dark ? "text-white" : "text-[#0F2747]";
  const gold = dark ? "#E4C06A" : "#A87B22";

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".rh-line", {
          xPercent: -12,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start: "top 85%" },
        });
        gsap.fromTo(
          ".rh-outline",
          { color: "rgba(0,0,0,0)" },
          {
            color: gold,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 75%", end: "top 30%", scrub: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={`font-black uppercase leading-[0.92] tracking-tight ${className}`}>
      {lines.map((l) => (
        <span
          key={l.text}
          className={`rh-line block ${l.indent ? "pl-[0.6em]" : ""} ${l.style === "outline" ? "rh-outline" : solid}`}
          style={l.style === "outline" ? { color: gold, WebkitTextStroke: `2px ${gold}` } : undefined}
        >
          {l.text}
        </span>
      ))}
    </Tag>
  );
}
