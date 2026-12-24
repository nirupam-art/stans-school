import Link from "next/link";
import Image from "next/image";
import RevealHeading from "@/components/site/RevealHeading";

/** Full-width photo band with the school motto. Photo drifts slower than the page (ScrollSmoother data-speed). */
export default function MottoBand() {
  return (
    <section className="relative overflow-hidden bg-[#0F2747] px-5 py-32 md:py-44">
      <div aria-hidden="true" className="absolute -inset-y-[20%] inset-x-0" data-speed="0.75">
        <Image src="/home/assembly-wide.jpg" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-[#0F2747]/75" />

      <div className="relative mx-auto max-w-[1180px]">
        <p lang="sa" className="text-2xl font-semibold text-[#E4C06A] md:text-3xl">शिक्षया संस्कारम्</p>
        <RevealHeading
          dark
          className="mt-4 text-[clamp(2.6rem,8vw,6.5rem)]"
          lines={[
            { text: "Education That", style: "solid" },
            { text: "Builds Character", style: "outline", indent: true },
          ]}
        />
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/85">
          Our motto, <em>shikshaya sanskaram</em>, guides everything we do: learning that shapes not only what our students know, but who they
          become.
        </p>
        <Link href="/about" className="mt-10 inline-flex h-14 items-center bg-[#C89B3C] px-8 text-sm font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#E4C06A]">
          About St. An&apos;s
        </Link>
      </div>
    </section>
  );
}
