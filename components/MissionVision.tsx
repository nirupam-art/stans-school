import Image from "next/image";
import { Target, Eye } from "lucide-react";
import SectionIntro from "@/components/site/SectionIntro";
import Reveal from "@/components/site/Reveal";
import ShieldIcon from "@/components/site/ShieldIcon";

const items = [
  {
    icon: Target,
    title: "Our Mission",
    body: "To provide quality education that develops academic excellence, discipline, creativity, confidence and moral values. We strive to create an environment where every student is encouraged to reach their full potential.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    body: "To nurture responsible, compassionate and future-ready citizens who contribute positively to society through knowledge, integrity, innovation and leadership.",
  },
];

export default function MissionVision() {
  return (
    <section className="relative overflow-hidden bg-[#0F2747] px-5 py-24 md:py-32">
      <div aria-hidden="true" className="absolute inset-0">
        <Image src="/home/assembly-standing.jpg" alt="" fill sizes="100vw" className="object-cover opacity-20" />
      </div>
      <div className="absolute inset-0 bg-[#0F2747]/70" />

      <div className="relative mx-auto max-w-[1180px]">
        <SectionIntro
          dark
          eyebrow="Our Purpose"
          title="Mission"
          highlight="& Vision"
          intro="Our commitment is to inspire excellence in academics, character, leadership and lifelong learning while preparing students for a successful future."
        />
        <Reveal className="mt-14 grid gap-6 md:grid-cols-2">
          {items.map((i) => (
            <div key={i.title} className="border-t-[5px] border-[#C89B3C] bg-white/[0.06] p-8 backdrop-blur-sm md:p-10">
              <ShieldIcon icon={i.icon} />
              <h3 className="mt-6 text-3xl font-black uppercase tracking-tight text-white">{i.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/85">{i.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
