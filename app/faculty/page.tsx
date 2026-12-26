import Image from "next/image";
import { GraduationCap, BookOpen, Users, Award } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SmoothScroll from "@/components/site/SmoothScroll";
import PageHero from "@/components/site/PageHero";
import SectionIntro from "@/components/site/SectionIntro";
import Reveal from "@/components/site/Reveal";
import ShieldIcon from "@/components/site/ShieldIcon";
import Footer from "@/components/Footer";
import { defaultFaculty, getFaculty } from "@/lib/faculty";

/** Refresh from the database at most once a minute (admin edits also refresh it at once). */
export const revalidate = 60;

async function loadFaculty() {
  const res = await getFaculty();
  if (res.ok) return res.data;
  // Before the table exists, and if Supabase is unreachable during a build, use the built-in list.
  if (res.missingTable || process.env.NEXT_PHASE === "phase-production-build") return defaultFaculty;
  // Otherwise fail this refresh, so Next.js keeps serving the last good page.
  throw new Error(`Faculty list unavailable: ${res.error}`);
}

const strengths = [
  {
    icon: GraduationCap,
    title: "Qualified Educators",
    description:
      "Our teachers bring strong academic knowledge, classroom experience, and commitment to student success.",
  },
  {
    icon: BookOpen,
    title: "Student-Centered Teaching",
    description:
      "Faculty members focus on concept clarity, regular practice, discipline, and individual attention.",
  },
  {
    icon: Users,
    title: "Guidance & Mentorship",
    description:
      "Teachers guide students beyond academics through values, confidence-building, and personal development.",
  },
  {
    icon: Award,
    title: "Academic Excellence",
    description:
      "Our faculty works consistently to maintain strong learning standards and board exam preparation.",
  },
];

export default async function FacultyPage() {
  const facultyMembers = await loadFaculty();

  return (
    <>
      <SiteHeader />
      <SmoothScroll>
        <main className="overflow-x-hidden">
          <PageHero
            eyebrow="Faculty"
            title="Dedicated"
            highlight="Teachers"
            intro="Meet the experienced and caring faculty of St. An's Secondary School, committed to academic excellence, discipline, values and holistic development."
            image="/home/assembly-standing.jpg"
          />

          {/* Strengths */}
          <section className="bg-[#F4F2EC] px-5 py-24 md:py-32">
            <div className="mx-auto max-w-[1180px]">
              <SectionIntro
                eyebrow="Teaching Excellence"
                title="Why Our Faculty"
                highlight="Stands Out"
                intro="Our educators work together to create a disciplined, supportive and inspiring learning environment for every child."
              />
              <Reveal as="ul" className="mt-14 grid gap-px bg-[#E3DED2] sm:grid-cols-2 lg:grid-cols-4">
                {strengths.map((s) => (
                  <li key={s.title} className="bg-[#F4F2EC] p-8">
                    <ShieldIcon icon={s.icon} size="sm" />
                    <h3 className="mt-6 text-xl font-black uppercase leading-tight tracking-tight text-[#0F2747]">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-[#2E3A4D]">{s.description}</p>
                  </li>
                ))}
              </Reveal>
            </div>
          </section>

          {/* Members */}
          <section className="bg-white px-5 py-24 md:py-32">
            <div className="mx-auto max-w-[1180px]">
              <SectionIntro
                eyebrow="Meet Our Team"
                title="Faculty"
                highlight="Members"
                intro="Our teachers help students build knowledge, confidence, discipline and strong moral values."
              />
              <Reveal as="ul" className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {facultyMembers.map((m) => (
                  <li key={m.sort_order + m.name} className="group">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#0F2747]">
                      <Image
                        src={m.image || "/crest.png"}
                        alt={m.image ? m.name : ""}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={`transition-transform duration-700 group-hover:scale-105 ${m.image ? "object-cover object-top" : "object-contain p-14"}`}
                      />
                      <span className="absolute left-0 top-0 bg-[#C89B3C] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#0F2747]">
                        {m.role}
                      </span>
                    </div>
                    <div className="relative -mt-10 mr-8 bg-white px-6 pt-6">
                      <h3 className="text-2xl font-black uppercase leading-tight tracking-tight text-[#0F2747]">{m.name}</h3>
                      <div className="mt-3 h-[3px] w-12 bg-[#C89B3C]" />
                      <p className="mt-3 font-bold text-[#2E3A4D]">{m.subject}</p>
                      <p className="mt-1 text-sm text-[#5C6573]">{m.qualification}</p>
                    </div>
                  </li>
                ))}
              </Reveal>
            </div>
          </section>

          {/* Contact band */}
          <section className="bg-[#0F2747] px-5 py-20">
            <div className="mx-auto flex max-w-[1180px] flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-black uppercase leading-none tracking-tight text-white">
                  Want to know more <span className="text-[#E4C06A]">about our faculty?</span>
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
                  Contact the school office for academic enquiries, admission guidance or teacher-related information.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a href="tel:+918003616345" className="inline-flex h-14 items-center bg-[#C89B3C] px-8 text-sm font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#E4C06A]">
                  Call School
                </a>
                <a href="mailto:schoolstans@gmail.com" className="inline-flex h-14 items-center border-2 border-white px-8 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#0F2747]">
                  Email School
                </a>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
