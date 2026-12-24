import Link from "next/link";

export default function AdmissionsCTA() {
  return (
    <section className="bg-[#F4F2EC] px-5 py-24">
      <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-10 border-l-0 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-[#A87B22]">Admissions 2026–27</p>
          <h2 className="mt-4 max-w-3xl text-[clamp(2.4rem,5.5vw,4.5rem)] font-black uppercase leading-[0.95] tracking-tight text-[#0F2747]">
            Give your child the St. An&apos;s start
          </h2>
          <div className="mt-6 h-[5px] w-28 bg-[#C89B3C]" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#2E3A4D]">
            Seats for Play Group to Class X are open now. Apply online, or call us to arrange a campus visit.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/admissions" className="inline-flex h-16 items-center bg-[#0F2747] px-9 text-base font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#17365F]">
            Apply Online
          </Link>
          <a href="tel:+918003616345" className="inline-flex h-16 items-center border-2 border-[#0F2747] px-9 text-base font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#0F2747] hover:text-white">
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
