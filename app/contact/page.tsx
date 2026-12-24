import SiteHeader from "@/components/site/SiteHeader";
import SmoothScroll from "@/components/site/SmoothScroll";
import PageHero from "@/components/site/PageHero";
import Footer from "@/components/Footer";
import ContactInfo from "@/components/ContactInfo";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <SmoothScroll>
        <main className="overflow-x-hidden">
          <PageHero
            eyebrow="Contact"
            title="Contact"
            highlight="Us"
            intro="Questions about admissions, academics or a campus visit? We're here to help."
            image="/home/assembly-seated.jpg"
          />
          <ContactInfo />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
