"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import CrestSpinner from "./CrestSpinner";

const SHOW_AFTER = 250; // ms; quicker page changes show nothing, so they don't flash
const GIVE_UP = 10000; // ms; never leave the overlay up if a page change is abandoned

/** Shows the turning crest from the moment a link is clicked until a slow next page arrives. */
export default function NavLoader() {
  const pathname = usePathname();
  const [pending, setPending] = useState(false);

  useEffect(() => {
    let showTimer: number | undefined;
    let giveUpTimer: number | undefined;

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (/\.\w+$/.test(url.pathname)) return; // files such as the brochure PDF

      window.clearTimeout(showTimer);
      window.clearTimeout(giveUpTimer);
      showTimer = window.setTimeout(() => setPending(true), SHOW_AFTER);
      giveUpTimer = window.setTimeout(() => setPending(false), GIVE_UP);
    };

    document.addEventListener("click", onClick, true);
    // Runs when the pathname changes, i.e. the new page is on screen.
    return () => {
      document.removeEventListener("click", onClick, true);
      window.clearTimeout(showTimer);
      window.clearTimeout(giveUpTimer);
      setPending(false);
    };
  }, [pathname]);

  if (!pending) return null;

  return (
    <div className="route-loader fixed inset-0 z-[90] flex items-center justify-center bg-[#0F2747]">
      <CrestSpinner />
    </div>
  );
}
