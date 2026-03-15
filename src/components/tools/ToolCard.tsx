import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ToolConfig } from "@/config/toolsConfig";
import { ArrowRight } from "lucide-react";

interface ToolCardProps {
  tool: ToolConfig;
}

/**
 * ToolCard Component
 * 
 * Displays a tool as an attractive card with icon, title, description,
 * and hover effects. Links to the tool's page.
 */
export function ToolCard({ tool }: ToolCardProps) {
  const Icon = tool.icon;

  return (
    <Link href={`/tools/${tool.slug}`}>
      <Card className="group h-full transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 hover:border-emerald-500/50 hover:-translate-y-1 cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 group-hover:from-emerald-500/20 group-hover:to-teal-500/20 transition-colors">
              <Icon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <CardTitle className="text-lg font-semibold mt-4 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
            {tool.title}
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground line-clamp-2">
            {tool.shortDescription}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-1.5">
            {tool.keywords.slice(0, 3).map((keyword) => (
              <span
                key={keyword}
                className="px-2 py-0.5 text-xs rounded-full bg-muted text-muted-foreground"
              >
                {keyword}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
