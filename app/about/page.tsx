import SiteHeader from "@/components/site/SiteHeader";
import SmoothScroll from "@/components/site/SmoothScroll";
import PageHero from "@/components/site/PageHero";
import Footer from "@/components/Footer";
import AboutStory from "@/components/AboutStory";
import MissionVision from "@/components/MissionVision";
import CoreValues from "@/components/CoreValues";
import SchoolHighlights from "@/components/SchoolHighlights";
import Timeline from "@/components/Timeline";
import ValuesMarquee from "@/components/home/ValuesMarquee";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <SmoothScroll>
        <main className="overflow-x-hidden">
          <PageHero
            eyebrow="About Us"
            title="About"
            highlight="St. An's"
            intro="Shaping confident, disciplined and compassionate students in Jalore since 2010."
            image="/home/assembly-wide.jpg"
          />
          <AboutStory />
          <MissionVision />
          <CoreValues />
          <ValuesMarquee />
          <SchoolHighlights />
          <Timeline />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
