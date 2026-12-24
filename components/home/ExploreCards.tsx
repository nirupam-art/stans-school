"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealHeading from "@/components/site/RevealHeading";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const cards = [
  {
    title: "A Message from Our Principal",
    body: "Education is more than academics: we nurture curiosity, discipline, confidence and values.",
    href: "/about",
    img: { src: "/hero-images/student1.jpg", alt: "The principal at his desk with four students looking at the computer together", zoom: 1.1 },
  },
  {
    title: "Facilities & Campus",
    body: "Bright classrooms and open grounds where students learn, play and gather every morning.",
    href: "/facilities",
    img: { src: "/home/assembly-seated.jpg", alt: "Students seated on the school ground during assembly" },
  },
  {
    title: "Our Faculty",
    body: "Experienced, caring teachers who know every student and guide them through each class.",
    href: "/faculty",
    img: { src: "/home/assembly-standing.jpg", alt: "A teacher leading students in morning assembly", position: "45% 70%" },
  },
];

export default function ExploreCards() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ex-card", {
          y: 90,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: ".ex-grid", start: "top 80%" },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="bg-white px-5 py-28">
      <div className="mx-auto max-w-[1280px]">
        <RevealHeading
          className="text-[clamp(2.8rem,8vw,6.5rem)]"
          lines={[
            { text: "Learning", style: "solid" },
            { text: "With Values", style: "outline", indent: true },
          ]}
        />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#2E3A4D] md:ml-24">
          We believe every child has unique potential. Our commitment is to create a safe, disciplined and inspiring environment where every
          student has what they need to reach their goals.
        </p>

        <ul className="ex-grid mt-16 grid gap-8 md:grid-cols-3">
          {cards.map((c) => (
            <li key={c.href} className="ex-card group flex flex-col">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={c.img.src}
                  alt={c.img.alt}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: c.img.position ?? "center", scale: c.img.zoom ? String(c.img.zoom) : undefined }}
                />
              </div>
              <div className="relative -mt-14 mr-10 flex flex-1 flex-col bg-white px-6 pt-6">
                <h3 className="text-2xl font-extrabold leading-tight text-[#0F2747]">{c.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-[#2E3A4D]">{c.body}</p>
                <Link href={c.href} className="mt-6 inline-flex h-12 w-fit items-center bg-[#C89B3C] px-7 text-sm font-extrabold uppercase tracking-wider text-[#0F2747] transition-colors hover:bg-[#E4C06A]">
                  Learn More
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
