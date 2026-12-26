import { MonitorSmartphone, FlaskConical, Laptop, Library, Trophy, ShieldCheck, type LucideIcon } from "lucide-react";

export type Facility = {
  id: string;
  title: string;
  icon: LucideIcon;
  /** Real school photo. Leave out until one is available: the section then shows a navy icon panel. */
  image?: string;
  imageAlt?: string;
  description: string;
  features: string[];
};

export const facilities: Facility[] = [
  {
    id: "academics",
    title: "Smart Classrooms",
    icon: MonitorSmartphone,
    image: "/facilities/smart-classroom.jpg",
    imageAlt: "Students watching a science lesson on the smart board with their teacher",
    description:
      "Our classrooms are equipped with modern teaching aids that make learning interactive, engaging, and enjoyable for every student.",
    features: ["Digital Learning", "Projector Enabled", "Comfortable Seating", "Interactive Teaching"],
  },
  {
    id: "science",
    title: "Science Laboratory",
    icon: FlaskConical,
    description:
      "Students perform practical experiments in Physics, Chemistry, and Biology under expert supervision following the RBSE curriculum.",
    features: ["Physics Lab", "Chemistry Lab", "Biology Lab", "Hands-on Experiments"],
  },
  {
    id: "computer",
    title: "Computer Laboratory",
    icon: Laptop,
    description: "Modern computers with internet access help students develop digital skills and prepare for the future.",
    features: ["Latest Computers", "Internet Access", "Practical Sessions", "Digital Literacy"],
  },
  {
    id: "library",
    title: "Library",
    icon: Library,
    image: "/facilities/library.jpg",
    imageAlt: "Library shelves filled with textbooks and storybooks",
    description:
      "A peaceful library filled with academic books, reference materials, newspapers, and storybooks to develop reading habits.",
    features: ["Reference Books", "Story Books", "Reading Corner", "Daily Newspapers"],
  },
  {
    id: "sports",
    title: "Sports & Physical Education",
    icon: Trophy,
    image: "/hero-images/student3.jpg",
    imageAlt: "Two students holding up their trophies",
    description:
      "We encourage physical fitness through outdoor games, sports competitions, and regular physical education activities.",
    features: ["Outdoor Games", "Annual Sports", "Fitness Activities", "Team Spirit"],
  },
  {
    id: "safety",
    title: "Safe & Secure Campus",
    icon: ShieldCheck,
    image: "/facilities/campus.jpg",
    imageAlt: "The school courtyard with classrooms on every side",
    description:
      "Student safety is our highest priority with a disciplined environment and secure campus infrastructure.",
    features: ["Safe Environment", "Disciplined Campus", "Student Monitoring", "Clean Environment"],
  },
];
