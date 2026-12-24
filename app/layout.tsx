import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { montserrat } from "@/components/site/fonts";
import { CREST_READY_SCRIPT } from "@/components/site/CrestSpinner";
import NavLoader from "@/components/site/NavLoader";
import PageLoader from "@/components/site/PageLoader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "St. An's Secondary School | Jalore",
  description:
    "Official website of St. An's Secondary School, Jalore, Rajasthan.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  verification: {
    google: "drxDfBMeAnQlIoYk5nWZX6gfXS9yW-qx2sGzNxm_YHM",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        <link rel="preload" as="image" href="/crest-spin.webp" type="image/webp" fetchPriority="high" />
        <script dangerouslySetInnerHTML={{ __html: CREST_READY_SCRIPT }} />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col font-[family-name:var(--font-montserrat)]">
        <PageLoader />
        <NavLoader />
        {children}
        <Analytics />
      </body>
    </html>
  );
}