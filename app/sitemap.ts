import type { MetadataRoute } from "next";
import { SITE_URL, NAV } from "@/lib/brand";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", ...NAV.map((n) => n.href)];
  return routes.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
