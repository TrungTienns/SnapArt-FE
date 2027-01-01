import type { MetadataRoute } from "next";

const siteUrl = "https://www.snaparthcm.com";

const staticRoutes = [
  "",
  "/workshops",
  "/booking",
  "/custom-art",
  "/gallery",
  "/about",
  "/cookies",
];

async function fetchProductIds(): Promise<string[]> {
  try {
    const apiOrigin = new URL(process.env.SNAPART_API_ORIGIN ?? "http://127.0.0.1:4000").origin;
    const response = await fetch(`${apiOrigin}/api/v1/products`, {
      headers: { "X-SnapArt-Client": "web" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4_000),
    });
    if (!response.ok) return [];
    const data = (await response.json()) as { products?: Array<{ id?: string }> };
    return (data.products ?? []).map((item) => item.id).filter((id): id is string => Boolean(id));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const productIds = await fetchProductIds();

  const baseEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const productEntries: MetadataRoute.Sitemap = productIds.map((id) => ({
    url: `${siteUrl}/custom-art/${encodeURIComponent(id)}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...baseEntries, ...productEntries];
}
