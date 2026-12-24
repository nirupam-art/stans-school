import Link from "next/link";
import RevealHeading from "@/components/site/RevealHeading";

export default function IntroSection() {
  return (
    <section className="relative bg-[#F4F2EC] px-5 pb-10 pt-28 md:pb-14 md:pt-36">
      {/* Faded crest watermark (parallax via ScrollSmoother data-speed) */}
      <div aria-hidden="true" data-speed="0.8" className="pointer-events-none absolute -right-24 top-10 hidden w-[620px] md:block">
        <svg viewBox="0 0 200 230" className="w-full" fill="none">
          <path d="M100 6 L192 30 V140 C192 180 150 210 100 224 C50 210 8 180 8 140 V30 Z" stroke="#0F2747" strokeOpacity="0.08" strokeWidth="10" />
          <path d="M100 26 L174 45 V138 C174 170 140 194 100 205 C60 194 26 170 26 138 V45 Z" fill="#0F2747" fillOpacity="0.05" />
          <text x="100" y="135" textAnchor="middle" fontSize="44" fontWeight="900" fill="#C89B3C" fillOpacity="0.18" fontFamily="var(--font-montserrat)">2010</text>
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1180px]">
        <RevealHeading
          className="text-[clamp(3rem,9vw,7.5rem)]"
          lines={[
            { text: "A Legacy", style: "solid" },
            { text: "Of Learning", style: "outline", indent: true },
            { text: "Since 2010", style: "outline", indent: true },
          ]}
        />
        <div className="ml-[0.6em] mt-8 h-[6px] w-28 bg-[#C89B3C] text-[clamp(3rem,9vw,7.5rem)]" />
        <div className="mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-[#2E3A4D] md:ml-24">
          <p>
            Established in 2010, St. An&apos;s Secondary School has been dedicated to providing quality education under the Rajasthan Board
            (RBSE). We create a safe, disciplined and inspiring environment where students grow academically, socially and morally.
          </p>
          <p>
            Through experienced teachers, modern teaching methods and co-curricular activities, we help every child become confident,
            responsible and compassionate.
          </p>
          <Link href="/about" className="inline-flex h-14 items-center bg-[#0F2747] px-8 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#17365F]">
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
