import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { GalleryArchive } from "./GalleryArchive";

export const metadata: Metadata = {
  title: "Gallery | SnapArt",
  description: "A photo journal of paint, paper, and workshop moments.",
};

export default function GalleryPage() {
  return (
    <MainLayout className="snap-gallery-archive">
      <GalleryArchive />
    </MainLayout>
  );
}
