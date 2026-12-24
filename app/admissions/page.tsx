import { Download, FileText, Phone, Mail, ClipboardList, Users, CheckCircle } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import PageHero from "@/components/site/PageHero";
import SectionIntro from "@/components/site/SectionIntro";
import Reveal from "@/components/site/Reveal";
import ShieldIcon from "@/components/site/ShieldIcon";
import Footer from "@/components/Footer";
import AdmissionForm from "@/components/AdmissionForm";

const steps = [
  { icon: ClipboardList, title: "Submit Enquiry", body: "Fill the online admission enquiry form with student and parent details." },
  { icon: Users, title: "School Contact", body: "Our admission team will contact parents for guidance and further details." },
  { icon: CheckCircle, title: "Confirmation", body: "Visit the school, complete required formalities, and confirm the admission." },
];

export default function Admissions() {
  return (
    <>
      {/* No smooth-scroll wrapper: the form and the #admission-form jump link work best with normal scrolling. */}
      <SiteHeader />
      <main className="overflow-x-hidden bg-[#F4F2EC]">
        <PageHero
          eyebrow="Admissions"
          title="Begin Your Child's"
          highlight="Journey"
          intro="Admissions are open for 2026–27. St. An's Secondary School welcomes students from Play Group to Class X with a focus on academics, values, discipline and holistic development."
          image="/hero-images/student2.jpg"
        />

        {/* Quick actions */}
        <div className="relative z-10 mx-auto -mt-10 flex max-w-[1180px] flex-col gap-3 px-5 sm:flex-row">
          <a href="#admission-form" className="inline-flex h-16 items-center justify-center bg-[#C89B3C] px-10 text-sm font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#E4C06A]">
            Fill Admission Form
          </a>
          <a href="/schoolbroucher.pdf" download className="inline-flex h-16 items-center justify-center gap-3 bg-[#0F2747] px-10 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#17365F]">
            <Download size={18} aria-hidden="true" /> Download Brochure
          </a>
        </div>

        {/* Process */}
        <section className="px-5 py-24 md:py-28">
          <div className="mx-auto max-w-[1180px]">
            <SectionIntro
              eyebrow="Simple Process"
              title="Admission"
              highlight="Process"
              intro="Complete the admission enquiry form and our school team will contact you with the next steps."
            />
            <Reveal as="ul" className="mt-14 grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="relative bg-white p-8 md:p-10">
                  <span aria-hidden="true" className="absolute right-6 top-4 text-7xl font-black text-[#F4F2EC]">{i + 1}</span>
                  <div className="relative">
                    <ShieldIcon icon={s.icon} />
                    <p className="mt-6 text-sm font-extrabold uppercase tracking-wider text-[#A87B22]">Step {i + 1}</p>
                    <h3 className="mt-1 text-2xl font-black uppercase tracking-tight text-[#0F2747]">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-[#2E3A4D]">{s.body}</p>
                  </div>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Brochure */}
        <section className="bg-[#0F2747] px-5 py-24">
          <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <SectionIntro
                dark
                eyebrow="School Brochure"
                title="Download The"
                highlight="Brochure"
                intro="Get complete information about St. An's Secondary School, academics, infrastructure, safety, transport, hostel facilities and admission details in one brochure."
              />
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="/schoolbroucher.pdf" download className="inline-flex h-14 items-center gap-3 bg-[#C89B3C] px-8 text-sm font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#E4C06A]">
                  <Download size={18} aria-hidden="true" /> Download
                </a>
                <a href="/schoolbroucher.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center gap-3 border-2 border-white px-8 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#0F2747]">
                  <FileText size={18} aria-hidden="true" /> View Brochure
                </a>
              </div>
            </div>
            <div className="border-t-[6px] border-[#C89B3C] bg-white p-8 md:p-10">
              <FileText size={44} className="text-[#A87B22]" aria-hidden="true" />
              <h3 className="mt-5 text-3xl font-black uppercase leading-tight tracking-tight text-[#0F2747]">St. An&apos;s School Brochure</h3>
              <ul className="mt-5 space-y-2 font-bold text-[#2E3A4D]">
                {["English Medium Co-Educational School", "NCERT Curriculum", "Play Group to Class X"].map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-2.5 w-2.5 rotate-45 bg-[#C89B3C]" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 space-y-3 border-t border-[#E3DED2] pt-6">
                <a href="tel:+918003616345" className="flex items-center gap-3 font-bold text-[#0F2747] hover:text-[#A87B22]">
                  <Phone size={18} aria-hidden="true" /> +91 80036 16345
                </a>
                <a href="mailto:schoolstans@gmail.com" className="flex items-center gap-3 font-bold text-[#0F2747] hover:text-[#A87B22]">
                  <Mail size={18} aria-hidden="true" /> schoolstans@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="admission-form" className="scroll-mt-40">
          <AdmissionForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
