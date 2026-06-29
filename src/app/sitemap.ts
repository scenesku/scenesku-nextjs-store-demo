import type { MetadataRoute } from "next";
import { getAllScenePacks } from "@/lib/scenesku-api";

const BASE_URL = "https://scenesku.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/privacy", priority: 0.5 },
    { path: "/terms", priority: 0.5 },
  ];

  const staticEntries = staticPages.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority,
  }));

  let packEntries: MetadataRoute.Sitemap = [];
  try {
    const result = await getAllScenePacks(1, 100);
    packEntries = result.data.map((pack) => ({
      url: `${BASE_URL}/products/${pack.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));
  } catch {
    // API unavailable during build — sitemap will only include static pages
  }

  return [...staticEntries, ...packEntries];
}
