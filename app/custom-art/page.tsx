import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";

export const metadata: Metadata = { title: "Custom art | SnapArt", description: "Commission a personal SnapArt piece shaped around your story, colours and space." };

export default function CustomArtPage() {
  return (
    <MainLayout className="studio-about-page">
      <p className="art-kicker">SnapArt / Commission</p>
      <h1>A piece of <span className="font-pencil">your own.</span></h1>
      <p>Tell us who it’s for, where it will live, and the colours you have in mind. Send a photo or a sketch if you have one.</p>
      <a className="about-editorial-text-link" href="mailto:snaparthcm@gmail.com?subject=Custom%20art%20enquiry">Email the studio ↗</a>
      <p><a className="about-editorial-text-link" href="https://www.instagram.com/snapart.studio/" target="_blank" rel="noopener noreferrer">Message @snapart.studio</a></p>
    </MainLayout>
  );
}
