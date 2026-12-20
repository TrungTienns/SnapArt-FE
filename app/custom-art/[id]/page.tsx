import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProductDetail } from "@/components/custom-art/ProductDetail";

export const metadata: Metadata = { title: "Original painting | SnapArt", description: "Explore an original one-of-one painting from the SnapArt studio." };
export const instant = false;

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <MainLayout className="custom-art-page"><ProductDetail id={id} /></MainLayout>;
}
