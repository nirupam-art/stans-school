"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Animates its direct children (or any element marked `data-reveal`)
 * in as they scroll into view: fade + rise, staggered.
 * Without motion, everything simply shows.
 */
export default function Reveal({
  children,
  className = "",
  from = "up",
  stagger = 0.1,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  from?: "up" | "left" | "right";
  stagger?: number;
  as?: "div" | "ul" | "section";
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = ref.current!;
        const marked = el.querySelectorAll("[data-reveal]");
        const targets = marked.length ? marked : el.children;
        gsap.from(targets, {
          y: from === "up" ? 60 : 0,
          x: from === "left" ? -70 : from === "right" ? 70 : 0,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger,
          scrollTrigger: { trigger: el, start: "top 82%" },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={className}>
      {children}
    </Tag>
  );
}
