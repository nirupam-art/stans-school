import fs from "node:fs";
import path from "node:path";

import SiteHeader from "@/components/site/SiteHeader";
import PageHero from "@/components/site/PageHero";
import Footer from "@/components/Footer";
import GalleryClient, {
  type AutoGalleryImage,
} from "@/components/GalleryClient";

const galleryFolders = [
  {
    label: "Annual Function",
    folder: "annual-function",
  },
  {
    label: "Assembly",
    folder: "assembly",
  },
  {
    label: "Celebrations",
    folder: "celebrations",
  },
  {
    label: "Classroom",
    folder: "classroom",
  },
  {
    label: "School Trip",
    folder: "school-trip",
  },
  {
    label: "Session 2024-25",
    folder: "session-2024-25",
  },
  {
    label: "Sports",
    folder: "sports",
  },
];

const allowedExtensions = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

function formatTitle(fileName: string) {
  return fileName
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function getGalleryImages(): AutoGalleryImage[] {
  const galleryRoot = path.join(process.cwd(), "public", "gallery");

  const images: AutoGalleryImage[] = [];

  for (const category of galleryFolders) {
    const folderPath = path.join(galleryRoot, category.folder);

    if (!fs.existsSync(folderPath)) {
      continue;
    }

    const files = fs
      .readdirSync(folderPath)
      .filter((file) =>
        allowedExtensions.includes(path.extname(file).toLowerCase())
      )
      .sort();

    for (const file of files) {
      images.push({
        src: `/gallery/${category.folder}/${file}`,
        title: formatTitle(file),
        category: category.label,
      });
    }
  }

  return images;
}

export default function GalleryPage() {
  const images = getGalleryImages();

  const categories = [
    "All Photos",
    ...galleryFolders.map((folder) => folder.label),
  ];

  return (
    <>
      {/* No smooth-scroll wrapper here: the full-screen photo viewer needs normal page scrolling. */}
      <SiteHeader />
      <main className="min-h-screen overflow-x-hidden bg-[#F4F2EC]">
        <PageHero
          eyebrow="Gallery"
          title="School"
          highlight="Gallery"
          intro="Campus life, morning assembly, cultural events, school trips, annual functions, sports and celebrations at St. An's."
          image="/home/assembly-standing.jpg"
        />
        <GalleryClient images={images} categories={categories} />
      </main>
      <Footer />
    </>
  );
}
