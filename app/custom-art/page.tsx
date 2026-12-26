import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { CustomArtHeading } from "@/components/custom-art/CustomArtHeading";
import { CustomArtShop } from "@/components/custom-art/CustomArtShop";

export const metadata: Metadata = { title: "Custom art | SnapArt", description: "Commission a personal SnapArt piece shaped around your story, colours and space." };

export default function CustomArtPage() {
  return (
    <MainLayout className="custom-art-page">
      <CustomArtHeading />
      <CustomArtShop />
    </MainLayout>
  );
}
