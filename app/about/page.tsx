import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { en } from "@/locales";
import { AboutContent } from "./AboutContent";
import "./about.css";

const copy = en.aboutPage;

export const metadata: Metadata = {
  title: "Our Studio & Our Story | SnapArt",
  description: copy.intro,
  openGraph: {
    title: "A little paint. A place to belong. | SnapArt",
    description: copy.intro,
    url: "/about",
    images: [{ url: "/assets/images/snapart1.jpg", width: 1920, height: 2560, alt: copy.photos.studio }],
  },
};

export default function AboutPage() {
  return (
    <MainLayout className="about-editorial-page">
      <AboutContent />
    </MainLayout>
  );
}
