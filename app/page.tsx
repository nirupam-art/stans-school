import Footer from "@/components/Footer";
import SiteHeader from "@/components/site/SiteHeader";
import HomeHero from "@/components/home/HomeHero";
import IntroSection from "@/components/home/IntroSection";
import FeatureCollage, { type Feature } from "@/components/home/FeatureCollage";
import AtAGlance from "@/components/home/AtAGlance";
import ValuesMarquee from "@/components/home/ValuesMarquee";
import ExploreCards from "@/components/home/ExploreCards";
import MottoBand from "@/components/home/MottoBand";
import AdmissionsCTA from "@/components/home/AdmissionsCTA";
import SmoothScroll from "@/components/site/SmoothScroll";
import NewsToast from "@/components/home/NewsToast";

const features: Feature[] = [
  {
    title: "Academics",
    subtitle: "Strong foundations, clear thinking",
    body: "A focused RBSE curriculum, regular assessment and personal attention help every student build confidence and earn consistent board results.",
    href: "/about",
    images: [
      { src: "/hero-images/student1.jpg", alt: "The principal working at his desk with four students", zoom: 1.08 },
      { src: "/home/class-3.jpg", alt: "Class 3 students with their teachers", position: "50% 72%", zoom: 1.6 },
      { src: "/home/primary-class.jpg", alt: "Primary students gathered outdoors for a class photo" },
    ],
  },
  {
    title: "Sports & Activities",
    subtitle: "Confidence beyond the classroom",
    body: "Games, athletics, competitions and celebrations teach students to take on challenges, work together and strive for excellence.",
    href: "/gallery",
    images: [
      { src: "/hero-images/student3.jpg", alt: "Two students holding up their trophies", zoom: 1.06 },
      { src: "/home/assembly-standing.jpg", alt: "Students standing in rows on the ground for morning assembly" },
      { src: "/hero-images/student2.jpg", alt: "A row of students in uniform with arms folded" },
    ],
  },
  {
    title: "Early Years",
    subtitle: "Happy first steps",
    body: "From Play Group to UKG, our youngest learners explore, play and grow in a caring, joyful environment.",
    href: "/admissions",
    images: [
      { src: "/home/nursery.jpg", alt: "Nursery class seated with their teachers", position: "50% 88%", zoom: 1.75 },
      { src: "/home/lkg.jpg", alt: "LKG class seated with their teachers", position: "50% 72%", zoom: 1.6 },
      { src: "/home/primary-class.jpg", alt: "Young students in red and blue uniforms outdoors" },
    ],
  },
];

export default function Home() {
  return (
    <div>
      <SiteHeader />
      <NewsToast />
      <SmoothScroll>
        <main className="overflow-x-hidden bg-[#F4F2EC]">
          <HomeHero />
          <IntroSection />
          <FeatureCollage feature={features[0]} />
          <FeatureCollage feature={features[1]} reverse />
          <FeatureCollage feature={features[2]} />
          <AtAGlance />
          <ValuesMarquee />
          <ExploreCards />
          <MottoBand />
          <AdmissionsCTA />
        </main>
        <Footer />
      </SmoothScroll>
    </div>
  );
}
