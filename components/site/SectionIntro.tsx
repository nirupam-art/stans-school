import RevealHeading, { type Line } from "./RevealHeading";

/**
 * Eyebrow + big two-tone heading + gold rule + intro paragraph,
 * the standard opening for a section.
 */
export default function SectionIntro({
  eyebrow,
  title,
  highlight,
  intro,
  dark = false,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  intro?: string;
  dark?: boolean;
  center?: boolean;
}) {
  const lines: Line[] = [{ text: title, style: "solid" }];
  if (highlight) lines.push({ text: highlight, style: "outline", indent: !center });

  return (
    <div className={center ? "flex flex-col items-center text-center" : ""}>
      {eyebrow && (
        <p className={`mb-4 text-sm font-extrabold uppercase tracking-[0.25em] ${dark ? "text-[#E4C06A]" : "text-[#A87B22]"}`}>{eyebrow}</p>
      )}
      <RevealHeading dark={dark} className="text-[clamp(2.4rem,6vw,5rem)]" lines={lines} />
      <div className="mt-6 h-[5px] w-28 bg-[#C89B3C]" />
      {intro && (
        <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/85" : "text-[#2E3A4D]"}`}>{intro}</p>
      )}
    </div>
  );
}
