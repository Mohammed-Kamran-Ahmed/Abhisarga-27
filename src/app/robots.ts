import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/*
  src/app/robots.ts
  Owner: D2 (foundation).
  Only production deployments may be indexed; previews stay hidden.
*/

export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV === "production";

  return {
    rules: isProduction
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
