import { MetadataRoute } from "next";
import { toolsConfig } from "@/config/toolsConfig";

/**
 * Generate sitemap for SEO
 * 
 * Includes:
 * - Homepage
 * - All tool pages
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://texttools.dev";

  // Generate tool pages
  const toolPages = toolsConfig.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...toolPages,
  ];
}
