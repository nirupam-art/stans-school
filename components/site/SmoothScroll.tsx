"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother);

/**
 * Wraps page content in GSAP ScrollSmoother for a gliding scroll.
 * Elements with data-speed / data-lag get parallax for free.
 * Fixed elements (header, popups) must live OUTSIDE this wrapper.
 * Skipped entirely when the visitor prefers reduced motion.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      const smoother = ScrollSmoother.create({
        wrapper: wrapperRef.current!,
        content: "#smooth-content",
        smooth: 1.1,
        effects: true,
        smoothTouch: false,
      });

      return () => smoother.kill();
    },
    { scope: wrapperRef }
  );

  return (
    <div id="smooth-wrapper" ref={wrapperRef}>
      <div id="smooth-content">{children}</div>
    </div>
  );
}
