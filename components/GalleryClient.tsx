"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getGalleryPhotos } from "@/lib/supabase";

import GalleryCard from "@/components/GalleryCard";
import GalleryLightbox from "@/components/GalleryLightbox";

export type AutoGalleryImage = {
  src: string;
  title: string;
  category: string;
};

type GalleryClientProps = {
  images: AutoGalleryImage[];
  categories: string[];
};

export default function GalleryClient({
  images: initialImages,
  categories,
}: GalleryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("All Photos");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [allImages, setAllImages] = useState<AutoGalleryImage[]>(initialImages);

  useEffect(() => {
    async function fetchSupabasePhotos() {
      const res = await getGalleryPhotos();
      if (res.success && res.data.length > 0) {
        const dynamicImages: AutoGalleryImage[] = res.data.map((item) => ({
          src: item.src,
          title: item.title,
          category: item.category,
        }));
        setAllImages([...dynamicImages, ...initialImages]);
      }
    }
    fetchSupabasePhotos();
  }, [initialImages]);

  const filteredImages =
    selectedCategory === "All Photos"
      ? allImages
      : allImages.filter((image) => image.category.toLowerCase() === selectedCategory.toLowerCase());

  const lightboxImages = filteredImages.map((image) => ({
    src: image.src,
    title: image.title,
    description: image.category,
  }));

  const openImage = (index: number) => {
    setSelectedIndex(index);
  };

  const closeImage = () => {
    setSelectedIndex(null);
  };

  const nextImage = () => {
    if (selectedIndex === null || filteredImages.length === 0) return;

    setSelectedIndex((selectedIndex + 1) % filteredImages.length);
  };

  const prevImage = () => {
    if (selectedIndex === null || filteredImages.length === 0) return;

    setSelectedIndex(
      (selectedIndex - 1 + filteredImages.length) %
        filteredImages.length
    );
  };

  return (
    <>
      {/* Category Buttons */}
      <section className="mx-auto max-w-[1180px] px-5 pt-16">
        <div className="mb-12 flex gap-2 overflow-x-auto pb-3 sm:mb-14 sm:flex-wrap sm:overflow-visible sm:pb-0" role="group" aria-label="Filter photos by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setSelectedIndex(null);
              }}
              aria-pressed={selectedCategory === category}
              className={`h-12 shrink-0 border-2 px-5 text-sm font-extrabold uppercase tracking-wider transition-colors duration-300 ${
                selectedCategory === category
                  ? "border-[#0F2747] bg-[#0F2747] text-white"
                  : "border-[#D9D3C4] bg-white text-[#0F2747] hover:border-[#C89B3C] hover:text-[#A87B22]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="mx-auto max-w-[1180px] px-5 pb-24">
        {filteredImages.length > 0 ? (
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="columns-1 gap-5 space-y-5 sm:gap-6 sm:space-y-6 md:columns-2 xl:columns-3"
          >
            {filteredImages.map((image, index) => (
              <div
                key={`${image.src}-${index}`}
                className="break-inside-avoid"
              >
                <GalleryCard
  src={image.src}
  title={image.title}
  index={index}
  onClick={() => openImage(index)}
  showText={false}
/>
              </div>
            ))}
          </motion.div>
        ) : (
          <div className="py-20 text-center sm:py-24">
            <h2 className="text-3xl font-black uppercase tracking-tight text-[#0F2747]">
              No photos found
            </h2>

            <p className="mt-3 text-[#5C6573]">
              Photos for this category are coming soon.
            </p>
          </div>
        )}
      </section>

      <GalleryLightbox
        images={lightboxImages}
        currentIndex={selectedIndex ?? 0}
        isOpen={selectedIndex !== null}
        onClose={closeImage}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </>
  );
}