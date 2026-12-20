import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { CustomArtShop } from "@/components/custom-art/CustomArtShop";

export const metadata: Metadata = { title: "Custom art | SnapArt", description: "Commission a personal SnapArt piece shaped around your story, colours and space." };

export default function CustomArtPage() {
  return (
    <MainLayout className="custom-art-page">
      <section className="custom-art-heading" aria-labelledby="custom-art-title">
        <p className="custom-art-kicker">SnapArt / Original paintings</p>
        <h1 id="custom-art-title">Available originals</h1>
      </section>
      <CustomArtShop />
    </MainLayout>
  );
}
