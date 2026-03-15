import { Metadata } from "next";
import { notFound } from "next/navigation";
import { toolsConfig, getToolBySlug } from "@/config/toolsConfig";
import { ToolPageClient } from "@/components/tools/ToolPageClient";

// Enable dynamic params for slugs not in generateStaticParams
export const dynamicParams = true;

// Force static rendering for Cloudflare Pages compatibility
export const dynamic = "force-static";

interface ToolPageProps {
  params: Promise<{
    slug: string;
  }>;
}

/**
 * Generate static params for all tools
 * This enables static generation for better SEO and performance
 */
export async function generateStaticParams() {
  return toolsConfig.map((tool) => ({
    slug: tool.slug,
  }));
}

/**
 * Generate metadata for SEO
 */
export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: "Tool Not Found",
    };
  }

  return {
    title: tool.title,
    description: tool.description,
    keywords: tool.keywords,
    openGraph: {
      title: `${tool.title} - Free Online Tool | TextTools`,
      description: tool.description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${tool.title} - Free Online Tool | TextTools`,
      description: tool.description,
    },
    alternates: {
      canonical: `/${tool.slug}`,
    },
  };
}

/**
 * Dynamic Tool Page
 * 
 * Renders individual tool pages with:
 * - Tool-specific UI and functionality
 * - SEO-optimized content (FAQs, How to Use)
 * - Structured data for search engines
 */
export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  // Generate JSON-LD structured data for SEO (only serializable data)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.title,
    description: tool.description,
    applicationCategory: "UtilityApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: tool.keywords,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  // Pass only serializable props to the client component
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Tool Content - Client Component handles the tool lookup */}
      <ToolPageClient slug={slug} />
    </>
  );
}
