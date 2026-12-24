import Image from "next/image";
import { School, BookOpen, ShieldCheck } from "lucide-react";
import SectionIntro from "@/components/site/SectionIntro";
import Reveal from "@/components/site/Reveal";
import ShieldIcon from "@/components/site/ShieldIcon";

const pillars = [
  { icon: School, title: "RBSE Affiliated", body: "Quality education aligned with the Rajasthan Board curriculum." },
  { icon: BookOpen, title: "Modern Learning", body: "Smart classrooms, science labs, a library and activity-based learning." },
  { icon: ShieldCheck, title: "Safe Environment", body: "A secure, nurturing campus focused on discipline, care and well-being." },
];

export default function AboutStory() {
  return (
    <section className="bg-[#F4F2EC] px-5 py-24 md:py-32">
      <div className="mx-auto grid max-w-[1180px] gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <SectionIntro eyebrow="Our Story" title="A Journey" highlight="Since 2010" />
          <Reveal className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-[#2E3A4D]">
            <p>
              Established in <strong>2010</strong>, St. An&apos;s Secondary School has been dedicated to providing quality education under the{" "}
              <strong>Rajasthan Board (RBSE)</strong>.
            </p>
            <p>
              Our mission is to create a safe, disciplined and inspiring environment where students develop academically, socially and morally
              while preparing for future challenges.
            </p>
            <p>
              We believe every child has unique potential. Through experienced teachers, modern teaching methods and co-curricular activities, we
              help students become confident, responsible and compassionate individuals.
            </p>
            <a
              href="https://www.stansjalore.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center bg-[#0F2747] px-8 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#17365F]"
            >
              Visit stansjalore.in
            </a>
          </Reveal>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src="/home/assembly-seated.jpg" alt="Students seated on the school ground during morning assembly" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
          </div>
          <Reveal from="right" className="relative -mt-20 mx-4 grid gap-3 sm:mx-6 sm:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="bg-white p-5 shadow-[0_18px_40px_rgba(15,39,71,0.12)]">
                <ShieldIcon icon={p.icon} size="sm" />
                <h3 className="mt-3 text-base font-extrabold uppercase leading-tight text-[#0F2747]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2E3A4D]">{p.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
