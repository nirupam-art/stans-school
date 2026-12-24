"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Img = { src: string; alt: string; position?: string; zoom?: number };

export type Feature = {
  title: string;
  subtitle: string;
  body: string;
  href: string;
  images: [Img, Img, Img];
};

function Photo({ img, className, sizes }: { img: Img; className: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={img.src} alt={img.alt} fill sizes={sizes} className="object-cover"
        style={{ objectPosition: img.position ?? "center", transform: img.zoom ? `scale(${img.zoom})` : undefined, transformOrigin: img.position ?? "center" }}
      />
    </div>
  );
}

/**
 * One big photo with two smaller photos overlapping its lower edge,
 * beside a heading block. Photos wipe open and the text slides in on scroll.
 */
export default function FeatureCollage({ feature, reverse = false }: { feature: Feature; reverse?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [main, a, b] = feature.images;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 70%" } });
        tl.from(".fc-main", { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "power3.inOut" })
          .from(".fc-small", { y: 80, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 }, "-=0.5")
          .from(".fc-text > *", { x: reverse ? -60 : 60, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, "-=0.9");
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="bg-[#F4F2EC] px-5 py-14 md:py-20">
      <div className={`mx-auto flex max-w-[1180px] flex-col gap-14 lg:items-center ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
        <div className="relative w-full pb-28 lg:w-[56%] lg:pb-36">
          <Photo img={main} sizes="(min-width:1024px) 640px, 100vw" className="fc-main aspect-[3/2] w-full" />
          <div className="absolute inset-x-[5%] bottom-0 grid grid-cols-2 gap-5">
            <Photo img={a} sizes="320px" className="fc-small aspect-[4/3] w-full border-4 border-[#F4F2EC]" />
            <Photo img={b} sizes="320px" className="fc-small aspect-[4/3] w-full border-4 border-[#F4F2EC]" />
          </div>
        </div>

        <div className="fc-text w-full lg:w-[44%]">
          <svg aria-hidden="true" width="64" height="40" viewBox="0 0 64 40" fill="none">
            <path d="M32 2 L62 14 L32 26 L2 14 Z" fill="#0F2747" />
            <path d="M14 20 V30 C14 34 22 38 32 38 C42 38 50 34 50 30 V20 L32 28 Z" fill="#C89B3C" />
          </svg>
          <h2 className="mt-4 text-[clamp(2.5rem,5vw,4rem)] font-black uppercase leading-none tracking-tight text-[#0F2747]">{feature.title}</h2>
          <div className="mt-4 h-[5px] w-3/5 max-w-[260px] bg-[#C89B3C]" />
          <h3 className="mt-8 text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold leading-tight text-[#1C2430]">{feature.subtitle}</h3>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#2E3A4D]">{feature.body}</p>
          <Link href={feature.href} className="mt-8 inline-flex h-14 items-center bg-[#0F2747] px-8 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#17365F]">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
