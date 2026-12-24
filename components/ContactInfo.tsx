import { MapPin, Phone, Mail, Clock, Navigation, ExternalLink } from "lucide-react";
import SectionIntro from "@/components/site/SectionIntro";
import Reveal from "@/components/site/Reveal";
import ShieldIcon from "@/components/site/ShieldIcon";

const directionsLink = "https://maps.app.goo.gl/npLb6B47yBuRACXG8";
const campusTourLink = "https://maps.app.goo.gl/kgqoAuu3o5374emt9";

const link = "font-bold text-[#0F2747] underline-offset-4 transition hover:text-[#A87B22] hover:underline";

export default function ContactInfo() {
  return (
    <>
      <section className="bg-[#F4F2EC] px-5 py-24 md:py-32">
        <div className="mx-auto max-w-[1180px]">
          <SectionIntro
            eyebrow="Contact Information"
            title="Get In"
            highlight="Touch"
            intro="We'd be happy to answer your questions about admissions, academics or campus visits."
          />

          <Reveal as="ul" className="mt-14 grid gap-px bg-[#E3DED2] sm:grid-cols-2 lg:grid-cols-4">
            <li className="bg-white p-8">
              <ShieldIcon icon={MapPin} size="sm" />
              <h3 className="mt-6 text-xl font-black uppercase tracking-tight text-[#0F2747]">Address</h3>
              <a href={directionsLink} target="_blank" rel="noopener noreferrer" className={`mt-3 block leading-relaxed ${link} font-medium text-[#2E3A4D]`}>
                Sanjay Nagar
                <br />
                Near Shaheed Bhagat Singh Stadium
                <br />
                Jalore, Rajasthan 343001
              </a>
            </li>
            <li className="bg-white p-8">
              <ShieldIcon icon={Phone} size="sm" />
              <h3 className="mt-6 text-xl font-black uppercase tracking-tight text-[#0F2747]">Call Us</h3>
              <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#A87B22]">Office</p>
              <a href="tel:+918003616345" className={link}>+91 80036 16345</a>
              <p className="mt-4 text-xs font-extrabold uppercase tracking-wider text-[#A87B22]">Principal</p>
              <a href="tel:+919413516345" className={link}>+91 94135 16345</a>
            </li>
            <li className="bg-white p-8">
              <ShieldIcon icon={Mail} size="sm" />
              <h3 className="mt-6 text-xl font-black uppercase tracking-tight text-[#0F2747]">Email</h3>
              <a href="mailto:schoolstans@gmail.com" className={`mt-3 block break-all ${link}`}>schoolstans@gmail.com</a>
            </li>
            <li className="bg-white p-8">
              <ShieldIcon icon={Clock} size="sm" />
              <h3 className="mt-6 text-xl font-black uppercase tracking-tight text-[#0F2747]">Office Hours</h3>
              <p className="mt-3 text-[#2E3A4D]">Monday – Saturday</p>
              <p className="mt-1 font-bold text-[#0F2747]">7:30 AM – 2:30 PM</p>
            </li>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#0F2747] px-5 py-24">
        <div className="mx-auto max-w-[1180px]">
          <SectionIntro
            dark
            eyebrow="Campus Location"
            title="Visit Our"
            highlight="Campus"
            intro="Find our school on Google Maps, or explore the campus virtually with our 360° view."
          />
          <div className="mt-12 border-[6px] border-[#C89B3C]">
            <div className="h-[320px] w-full sm:h-[420px] md:h-[520px]">
              <iframe
                title="St. An's School Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3605.882582480978!2d72.62535407463083!3d25.341720825833217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394300c63b124183%3A0xf93922f15ae823f7!2sSt.%20An&#39;s%20School%20Jalore!5e0!3m2!1sen!2sin!4v1783515075852!5m2!1sen!2sin"
                className="h-full w-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href={directionsLink} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center gap-3 bg-[#C89B3C] px-8 text-sm font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#E4C06A]">
              <Navigation size={18} aria-hidden="true" /> Get Directions
            </a>
            <a href={campusTourLink} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center gap-3 border-2 border-white px-8 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#0F2747]">
              <ExternalLink size={18} aria-hidden="true" /> View 360° Campus Tour
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
