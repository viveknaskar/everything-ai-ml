import type { MetadataRoute } from "next";
import { paths } from "@/data/paths";

export const dynamic = "force-static";

const SITE_URL = "https://everythingaiml.thedeveloperstory.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/paths`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...paths.map((p) => ({
      url: `${SITE_URL}/paths/${p.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
