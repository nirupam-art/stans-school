"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type GalleryCardProps = {
  src: string;
  title: string;
  description?: string;
  height?: "small" | "medium" | "large";
  index: number;
  onClick: () => void;
  showText?: boolean;
};

export default function GalleryCard({
  src,
  title,
  description = "",
  height = "medium",
  index,
  onClick,
  showText = true,
}: GalleryCardProps) {
  const heightClass = {
    small: "h-[240px] sm:h-[280px]",
    medium: "h-[280px] sm:h-[360px] md:h-[380px]",
    large: "h-[320px] sm:h-[440px] md:h-[520px]",
  };

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.04,
      }}
      whileHover={{ y: -6 }}
      onClick={onClick}
      className={`
        group
        relative
        block
        w-full
        overflow-hidden
        bg-[#0F2747]
        text-left
        transition-all
        duration-500
        ${heightClass[height]}
      `}
    >
      <Image
        src={src}
        alt={title}
        fill
        unoptimized
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      <div className="absolute inset-0 border-4 border-transparent transition-all duration-500 group-hover:border-[#C89B3C]" />

      {showText ? (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F2747]/90 via-[#0F2747]/30 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

          <div className="absolute bottom-0 left-0 w-full p-4 sm:p-6">
            <div className="border-l-4 border-[#C89B3C] bg-[#0F2747]/70 p-4 backdrop-blur-md transition-all duration-500 sm:p-5 md:translate-y-6 md:group-hover:translate-y-0">
              <p className="text-xs font-semibold uppercase tracking-[3px] text-[#E4C06A] sm:text-sm">
                St. An&apos;s School
              </p>

              <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                {title}
              </h3>

              {description && (
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-200 sm:mt-3">
                  {description}
                </p>
              )}

              <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#E4C06A] transition-all duration-300 group-hover:gap-4 sm:text-base">
                View Photo →
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex items-end bg-[#0F2747]/0 p-4 transition duration-500 group-hover:bg-[#0F2747]/45">
          <span className="translate-y-3 bg-[#C89B3C] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#0F2747] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View Photo
          </span>
        </div>
      )}
    </motion.button>
  );
}