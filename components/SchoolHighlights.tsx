import { School, MonitorSmartphone, FlaskConical, Library, Trophy, ShieldCheck, Bus, Trees } from "lucide-react";
import SectionIntro from "@/components/site/SectionIntro";
import Reveal from "@/components/site/Reveal";
import ShieldIcon from "@/components/site/ShieldIcon";

const highlights = [
  { icon: School, title: "RBSE Affiliated", description: "Quality education following the Rajasthan Board curriculum." },
  { icon: MonitorSmartphone, title: "Smart Classrooms", description: "Interactive teaching supported by modern technology." },
  { icon: FlaskConical, title: "Science Laboratory", description: "Well-equipped labs for practical learning and experiments." },
  { icon: Library, title: "Library", description: "A growing collection of books to inspire reading and research." },
  { icon: Trophy, title: "Sports & Activities", description: "Encouraging physical fitness, teamwork and leadership." },
  { icon: ShieldCheck, title: "Safe Campus", description: "A secure and disciplined environment for every student." },
  { icon: Bus, title: "Transport Facility", description: "Safe and reliable transportation for students." },
  { icon: Trees, title: "Healthy Environment", description: "A clean, green and student-friendly campus." },
];

export default function SchoolHighlights() {
  return (
    <section className="bg-[#F4F2EC] px-5 py-24 md:py-32">
      <div className="mx-auto max-w-[1180px]">
        <SectionIntro
          center
          eyebrow="School Highlights"
          title="What Makes Us"
          highlight="Special"
          intro="An environment where students learn, grow and discover their full potential through academics, technology, sports and values."
        />
        <Reveal as="ul" stagger={0.07} className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <li key={h.title} className="flex flex-col items-center text-center">
              <ShieldIcon icon={h.icon} />
              <h3 className="mt-5 text-lg font-extrabold uppercase tracking-tight text-[#0F2747]">{h.title}</h3>
              <p className="mt-2 leading-relaxed text-[#2E3A4D]">{h.description}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
