"use client";

import { useState, useMemo } from "react";
import { toolsConfig, type ToolConfig } from "@/config/toolsConfig";
import { ToolCard } from "@/components/tools/ToolCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Sparkles,
  Zap,
  Shield,
  Clock,
  ArrowRight,
} from "lucide-react";

/**
 * Homepage Component
 * 
 * Features:
 * - Hero section with gradient background
 * - Search functionality for tools
 * - Tool grid organized by category
 * - Feature highlights
 * - Fully responsive design
 */
export default function Homepage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Filter tools based on search and category
  const filteredTools = useMemo(() => {
    let tools = toolsConfig;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      tools = tools.filter(
        (tool) =>
          tool.title.toLowerCase().includes(query) ||
          tool.shortDescription.toLowerCase().includes(query) ||
          tool.keywords.some((keyword) => keyword.toLowerCase().includes(query))
      );
    }

    if (activeCategory) {
      tools = tools.filter((tool) => tool.category === activeCategory);
    }

    return tools;
  }, [searchQuery, activeCategory]);

  // Group tools by category
  const toolsByCategory = useMemo(() => {
    const groups: Record<string, ToolConfig[]> = {
      text: [],
      formatting: [],
      generation: [],
      utility: [],
    };

    filteredTools.forEach((tool) => {
      if (groups[tool.category]) {
        groups[tool.category].push(tool);
      }
    });

    return groups;
  }, [filteredTools]);

  const categories = [
    { id: "text", label: "Text Tools", count: toolsByCategory.text.length },
    { id: "formatting", label: "Formatting", count: toolsByCategory.formatting.length },
    { id: "generation", label: "Generation", count: toolsByCategory.generation.length },
    { id: "utility", label: "Utilities", count: toolsByCategory.utility.length },
  ];

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "All processing happens in your browser. No server delays.",
    },
    {
      icon: Shield,
      title: "100% Private",
      description: "Your text never leaves your device. No data collection.",
    },
    {
      icon: Clock,
      title: "Always Available",
      description: "Free to use, no registration required. Available 24/7.",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-emerald-950/20 dark:via-background dark:to-teal-950/20" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMGI0NTMiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        
        <div className="relative container mx-auto px-4 py-16 sm:py-24">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <Badge variant="secondary" className="mb-6 px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              <span className="text-xs font-medium">Free Online Tools</span>
            </Badge>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Text & Content Tools
              </span>
              <br />
              <span className="text-foreground">Made Simple</span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Free online tools for writers, developers, and content creators.
              Word counter, case converter, duplicate remover, and more.
              Fast, private, and no registration required.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for a tool..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 h-14 text-base rounded-2xl shadow-lg border-2 focus:border-emerald-500 focus:ring-emerald-500/20"
              />
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-3">
              {toolsConfig.slice(0, 4).map((tool) => (
                <a
                  key={tool.id}
                  href={`/tools/${tool.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-full bg-white dark:bg-card border shadow-sm hover:shadow-md hover:border-emerald-500/50 transition-all"
                >
                  <tool.icon className="h-4 w-4 text-emerald-600" />
                  {tool.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-y bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-4 p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
                  <feature.icon className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="container mx-auto px-4 py-16">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              {searchQuery ? "Search Results" : "All Tools"}
            </h2>
            <p className="text-muted-foreground">
              {filteredTools.length} tool{filteredTools.length !== 1 ? "s" : ""} available
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={activeCategory === null ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(null)}
              className={activeCategory === null ? "bg-emerald-600 hover:bg-emerald-700" : ""}
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category.id)}
                className={activeCategory === category.id ? "bg-emerald-600 hover:bg-emerald-700" : ""}
                disabled={category.count === 0}
              >
                {category.label}
                <Badge variant="secondary" className="ml-1.5 px-1.5 py-0">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Tools Grid */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-lg text-muted-foreground mb-4">
              No tools found matching your search.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory(null);
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="border-t bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Need a custom tool?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            We're constantly adding new tools. Have a suggestion? Let us know!
          </p>
          <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
            Request a Tool
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
