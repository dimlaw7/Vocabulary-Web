import { site } from "@/lib/site";
import { guides } from "@/lib/guides";

export default function sitemap() {
  const pages = [
    "",
    "/guides",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.6,
  }));

  const articles = guides.map((guide) => ({
    url: `${site.url}/guides/${guide.slug}`,
    lastModified: guide.date,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...pages, ...articles];
}
