import { Shield, Heart, Star, BookOpen, Users, Lightbulb } from "lucide-react";
import SectionIntro from "@/components/site/SectionIntro";
import Reveal from "@/components/site/Reveal";
import ShieldIcon from "@/components/site/ShieldIcon";

const values = [
  { icon: Shield, title: "Discipline", description: "Developing responsible and disciplined individuals." },
  { icon: Heart, title: "Compassion", description: "Teaching kindness, empathy and respect for everyone." },
  { icon: Star, title: "Excellence", description: "Encouraging students to achieve their highest potential." },
  { icon: BookOpen, title: "Lifelong Learning", description: "Creating curious minds with a love for learning." },
  { icon: Users, title: "Teamwork", description: "Building leadership and collaboration through participation." },
  { icon: Lightbulb, title: "Innovation", description: "Promoting creativity and modern thinking in education." },
];

export default function CoreValues() {
  return (
    <section className="bg-white px-5 py-24 md:py-32">
      <div className="mx-auto max-w-[1180px]">
        <SectionIntro
          eyebrow="Core Values"
          title="Values That"
          highlight="Shape Us"
          intro="At St. An's Secondary School, our values guide every lesson, every activity and every student's journey."
        />
        <Reveal as="ul" className="mt-14 grid gap-px bg-[#E3DED2] sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <li key={v.title} className="group bg-white p-8 transition-colors duration-300 hover:bg-[#0F2747]">
              <div className="flex items-start justify-between">
                <ShieldIcon icon={v.icon} size="sm" />
                <span className="text-sm font-extrabold text-[#A87B22] group-hover:text-[#E4C06A]">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-2xl font-black uppercase tracking-tight text-[#0F2747] group-hover:text-white">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-[#2E3A4D] group-hover:text-white/85">{v.description}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
