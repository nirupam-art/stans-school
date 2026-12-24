import type { AnnouncementRecord } from "@/lib/supabase";

/** Shown when Supabase has no active announcements (or cannot be reached). */
export const sampleNews: AnnouncementRecord[] = [
  {
    id: "sample-1",
    title: "Rakshabandhan Celebration & Holiday Notice",
    date: "August 2026",
    tag: "Holiday",
    description:
      "St. An's Secondary School will remain closed on account of Rakshabandhan. We wish all our students, parents, and staff a happy and joyful Rakshabandhan!",
    href: "",
  },
  {
    id: "sample-2",
    title: "Admissions Open for Academic Session 2026-27",
    date: "June 2026",
    tag: "Admissions",
    description:
      "Admissions are open for Nursery to Class X. Interested parents can fill out the online admission enquiry form or visit the school office on working days.",
    href: "/admissions",
  },
  {
    id: "sample-3",
    title: "Class X Board Examination Registration Forms",
    date: "Important Notice",
    tag: "Board Forms",
    description:
      "All Class X students are required to verify their registration details for the upcoming board examinations. Please contact your class teacher for signature verification.",
    href: "/contact",
  },
  {
    id: "sample-4",
    title: "Summer Vacation Notification & Homework Schedule",
    date: "May 2026",
    tag: "Holiday",
    description:
      "St. An's Secondary School will remain closed for summer vacation as per the academic calendar. Summer holiday homework has been uploaded on the portal.",
    href: "",
  },
  {
    id: "sample-5",
    title: "Annual Sports Meet & Inter-House Competitions",
    date: "February 2026",
    tag: "Event",
    description:
      "Congratulations to all houses for outstanding participation in cricket, athletics, badminton, and indoor sports events.",
    href: "/gallery",
  },
  {
    id: "sample-6",
    title: "Science Exhibition & Craft Fair 2026",
    date: "January 2026",
    tag: "Event",
    description:
      "Students from Class V to X showcased innovative working models in robotics, environmental science, and creative crafts.",
    href: "/gallery",
  },
];
