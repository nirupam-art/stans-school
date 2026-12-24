const values = ["Discipline", "Curiosity", "Confidence", "Values", "Sports", "Arts", "Leadership", "Kindness"];

/** Endless sideways ticker of school values. Always runs (slow, decorative); pauses on hover. */
export default function ValuesMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-12 pr-12">
      {values.map((v) => (
        <li key={v} className="flex items-center gap-12 text-[clamp(1.6rem,3vw,2.6rem)] font-black uppercase tracking-tight text-[#0F2747]">
          {v}
          <span aria-hidden="true" className="h-3 w-3 rotate-45 bg-[#C89B3C]" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Our values" className="overflow-hidden bg-[#F4F2EC] py-14">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
