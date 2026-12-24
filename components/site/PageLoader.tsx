"use client";

import { useEffect, useState } from "react";
import CrestSpinner from "./CrestSpinner";

const MIN_SHOW = 900; // ms since the visit began, so the crest never just flickers
const MAX_WAIT = 5000; // ms after which the page is shown even if photos are still loading
const FADE = 450; // ms, matches the transition below

/**
 * Full-screen crest shown on a first visit or refresh until the page has loaded.
 * It is part of the server HTML, so it appears before any JavaScript arrives.
 * If JavaScript never runs, the .page-loader CSS animation hides it.
 */
export default function PageLoader() {
  const [phase, setPhase] = useState<"loading" | "leaving" | "done">("loading");

  useEffect(() => {
    let fadeTimer: number | undefined;
    let minTimer: number | undefined;

    const leave = () => {
      window.clearTimeout(maxTimer);
      setPhase("leaving");
      fadeTimer = window.setTimeout(() => setPhase("done"), FADE);
    };
    const onLoad = () => {
      minTimer = window.setTimeout(leave, Math.max(0, MIN_SHOW - performance.now()));
    };
    const maxTimer = window.setTimeout(() => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(minTimer);
      leave();
    }, Math.max(0, MAX_WAIT - performance.now()));

    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.clearTimeout(fadeTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`page-loader fixed inset-0 z-[100] flex items-center justify-center bg-[#0F2747] transition-opacity duration-[450ms] ${
        phase === "leaving" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <CrestSpinner />
    </div>
  );
}
