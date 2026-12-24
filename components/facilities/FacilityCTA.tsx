import Link from "next/link";
import Image from "next/image";
import SectionIntro from "@/components/site/SectionIntro";

export default function FacilityCTA() {
  return (
    <section className="relative overflow-hidden bg-[#0F2747] px-5 py-28">
      <div aria-hidden="true" className="absolute inset-0" data-speed="0.8">
        <Image src="/home/assembly-seated.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25" />
      </div>
      <div className="absolute inset-0 bg-[#0F2747]/70" />
      <div className="relative mx-auto max-w-[1180px]">
        <SectionIntro
          dark
          eyebrow="Join Our School"
          title="Come See"
          highlight="Our Campus"
          intro="Our facilities give every student a safe, inspiring and engaging place to learn. Visit us, or explore the gallery to see school life."
        />
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact" className="inline-flex h-14 items-center bg-[#C89B3C] px-8 text-sm font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#E4C06A]">
            Contact Us
          </Link>
          <Link href="/gallery" className="inline-flex h-14 items-center border-2 border-white px-8 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#0F2747]">
            Explore Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
