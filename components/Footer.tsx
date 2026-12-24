import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { FaYoutube, FaInstagram } from "react-icons/fa";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Facilities", href: "/facilities" },
  { name: "Faculty", href: "/faculty" },
  { name: "Gallery", href: "/gallery" },
  { name: "News & Notices", href: "/news" },
  { name: "Admissions", href: "/admissions" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1D36] text-white/80">
      <div className="h-[6px] bg-[#C89B3C]" />

      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1fr]">
        {/* School */}
        <div>
          <Link href="/" className="flex items-center gap-4">
            <Image src="/crest.png" alt="" width={520} height={495} className="h-auto w-[84px]" />
            <div>
              <p className="text-2xl font-black uppercase leading-none tracking-tight text-white">St. An&apos;s</p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-[#E4C06A]">Secondary School</p>
            </div>
          </Link>
          <p lang="sa" className="mt-6 text-lg font-semibold text-[#E4C06A]">
            शिक्षया संस्कारम्
          </p>
          <p className="mt-3 max-w-sm text-sm leading-7">
            Quality education with strong values, modern learning and holistic development, from Play Group to Class X since 2010.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.2em] text-white">Quick Links</h2>
          <div className="mt-3 h-[3px] w-10 bg-[#C89B3C]" />
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm lg:grid-cols-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-[#E4C06A]">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.2em] text-white">Contact</h2>
          <div className="mt-3 h-[3px] w-10 bg-[#C89B3C]" />
          <ul className="mt-6 space-y-4 text-sm">
            <li>
              <a href="https://maps.app.goo.gl/npLb6B47yBuRACXG8" target="_blank" rel="noopener noreferrer" className="flex gap-3 leading-6 transition-colors hover:text-[#E4C06A]">
                <MapPin size={18} className="mt-1 shrink-0 text-[#C89B3C]" aria-hidden="true" />
                <span>
                  Sanjay Nagar, Near Shahid Bhagat Singh Stadium,
                  <br />
                  Jalore, Rajasthan - 343001
                </span>
              </a>
            </li>
            <li>
              <a href="tel:+918003616345" className="flex items-center gap-3 transition-colors hover:text-[#E4C06A]">
                <Phone size={18} className="shrink-0 text-[#C89B3C]" aria-hidden="true" />
                +91 80036 16345
              </a>
            </li>
            <li>
              <a href="mailto:schoolstans@gmail.com" className="flex items-center gap-3 break-all transition-colors hover:text-[#E4C06A]">
                <Mail size={18} className="shrink-0 text-[#C89B3C]" aria-hidden="true" />
                schoolstans@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.2em] text-white">Follow Us</h2>
          <div className="mt-3 h-[3px] w-10 bg-[#C89B3C]" />
          <p className="mt-6 text-sm leading-7">School updates, events, announcements and gallery moments.</p>
          <div className="mt-5 flex gap-3 text-xl">
            <a href="https://www.youtube.com/@Schoolstans" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex h-12 w-12 items-center justify-center border border-white/20 transition-colors hover:border-[#C89B3C] hover:bg-[#C89B3C] hover:text-[#0F2747]">
              <FaYoutube />
            </a>
            <a href="https://www.instagram.com/schoolstans/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-12 w-12 items-center justify-center border border-white/20 transition-colors hover:border-[#C89B3C] hover:bg-[#C89B3C] hover:text-[#0F2747]">
              <FaInstagram />
            </a>
          </div>
          <Link href="/admissions" className="mt-8 inline-flex h-12 items-center bg-[#C89B3C] px-6 text-sm font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#E4C06A]">
            Apply for Admission
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-white/60 sm:text-sm">
        © {new Date().getFullYear()} St. An&apos;s Secondary School, Jalore. All rights reserved.
      </div>
    </footer>
  );
}
