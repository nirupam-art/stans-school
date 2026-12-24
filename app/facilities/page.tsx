import SiteHeader from "@/components/site/SiteHeader";
import SmoothScroll from "@/components/site/SmoothScroll";
import PageHero from "@/components/site/PageHero";
import Footer from "@/components/Footer";
import FacilitySection from "@/components/facilities/FacilitySection";
import FacilityCTA from "@/components/facilities/FacilityCTA";
import { facilities } from "@/components/facilities/FacilitiesData";

export default function FacilitiesPage() {
  return (
    <>
      <SiteHeader />
      <SmoothScroll>
        <main className="overflow-x-hidden">
          <PageHero
            eyebrow="Facilities"
            title="Our"
            highlight="Facilities"
            intro="Classrooms, labs, a library, sports and a safe campus: everything students need to learn and grow."
            image="/home/assembly-seated.jpg"
          />
          {facilities.map((f, i) => (
            <section key={f.id} id={f.id} aria-label={f.title}>
              <FacilitySection index={i} reverse={i % 2 !== 0} />
            </section>
          ))}
          <FacilityCTA />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
