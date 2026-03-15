"use client";

import { getToolBySlug } from "@/config/toolsConfig";
import { ToolWrapper } from "@/components/tools/ToolWrapper";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

interface ToolPageClientProps {
  slug: string;
}

/**
 * Not Found Component (inline for client component)
 */
function ToolNotFoundClient() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted mb-6">
        <AlertCircle className="h-8 w-8 text-muted-foreground" />
      </div>
      <h1 className="text-3xl font-bold mb-4">Tool Not Found</h1>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        The tool you&apos;re looking for doesn&apos;t exist or has been moved.
        Please check the URL or browse our available tools.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
          <Link href="/">Browse All Tools</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    </div>
  );
}

/**
 * Tool Page Client Component
 * 
 * This component looks up the tool on the client side
 * to avoid passing non-serializable data from server to client.
 */
export function ToolPageClient({ slug }: ToolPageClientProps) {
  const tool = getToolBySlug(slug);

  if (!tool) {
    return <ToolNotFoundClient />;
  }

  return <ToolWrapper tool={tool} />;
}
