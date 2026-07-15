import type { MetadataRoute } from "next";

const baseUrl = "https://nexura.jp";

const routes = [
  "",
  "/about",
  "/services",
  "/services/ai-development",
  "/services/software-development",
  "/portfolio",
  "/careers",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
