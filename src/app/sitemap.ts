import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/*
  src/app/sitemap.ts
  Owner: D2 (foundation).
  Static MVP routes sitemap. Dynamic event/archive slugs can be appended once D1 data is wired.
*/

const staticRoutes = [
  "",
  "/about",
  "/events",
  "/events/tech",
  "/events/non-tech",
  "/hackathon",
  "/sponsors",
  "/sponsors/call",
  "/archive",
  "/merch",
  "/members",
  "/faq",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
