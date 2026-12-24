import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { ProductDetail } from "@/components/custom-art/ProductDetail";

interface ProductSummary {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  imageUrls?: string[];
}

const fallbackMetadata: Metadata = {
  title: "Original painting | SnapArt",
  description: "Explore an original one-of-one painting from the SnapArt studio.",
};

async function fetchProductMetadata(id: string): Promise<ProductSummary | null> {
  try {
    const apiOrigin = new URL(process.env.SNAPART_API_ORIGIN ?? "http://127.0.0.1:4000").origin;
    const response = await fetch(`${apiOrigin}/api/v1/products/${encodeURIComponent(id)}`, {
      headers: { "X-SnapArt-Client": "web" },
      cache: "no-store",
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { product?: ProductSummary };
    return data?.product ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = await fetchProductMetadata(id);
  if (!product) return fallbackMetadata;

  const title = `${product.title} | SnapArt`;
  const description = product.description?.trim() || fallbackMetadata.description!;
  const previewImage = product.imageUrls?.[0] || product.imageUrl;

  return {
    title,
    description,
    alternates: { canonical: `/custom-art/${id}` },
    openGraph: {
      title,
      description,
      url: `/custom-art/${id}`,
      type: "website",
      ...(previewImage ? { images: [{ url: previewImage, alt: product.title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(previewImage ? { images: [previewImage] } : {}),
    },
  };
}

export const instant = false;

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <MainLayout className="custom-art-page"><ProductDetail id={id} /></MainLayout>;
}
