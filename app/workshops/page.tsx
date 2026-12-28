import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { WorkshopsContent } from "./WorkshopsContent";
import "./workshop-studio.css";

export const metadata: Metadata = {
  title: "Painting Workshops | SnapArt",
  description: "Explore acrylic painting, watercolour and pottery painting at the SnapArt studio in Saigon.",
};

export default function WorkshopsPage() {
  return (
    <MainLayout className="workshop-studio">
      <WorkshopsContent />
    </MainLayout>
  );
}
