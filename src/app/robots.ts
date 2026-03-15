import { MetadataRoute } from "next";

/**
 * Generate robots.txt for SEO
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: "https://texttools.dev/sitemap.xml",
  };
}
