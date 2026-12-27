import type { MetadataRoute } from "next";
import { CITIES, cityPath } from "@/lib/cities";
import { CORRIDORS } from "@/lib/corridors";
import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["/", "/corridors", "/guides", "/list-your-shop"].map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: now,
  }));

  return [
    ...staticRoutes,
    ...CORRIDORS.map((corridor) => ({
      url: `${SITE_URL}/corridors/${corridor.slug}`,
      lastModified: now,
    })),
    ...CITIES.map((city) => ({
      url: `${SITE_URL}${cityPath(city)}`,
      lastModified: now,
    })),
    ...GUIDES.map((guide) => ({
      url: `${SITE_URL}/guides/${guide.slug}`,
      lastModified: now,
    })),
  ];
}
