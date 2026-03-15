"use client";

import { useState, useCallback } from "react";
import { type ToolConfig, type ToolResult } from "@/config/toolsConfig";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Copy,
  RotateCcw,
  Check,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ToolWrapperProps {
  tool: ToolConfig;
}

/**
 * ToolWrapper Component
 * 
 * A universal wrapper that provides:
 * - Text input/output areas
 * - Tool-specific options (rendered via optionsComponent if available)
 * - Copy, clear, and reset functionality
 * - Result display with stats
 * - FAQs and how-to-use sections for SEO
 */
export function ToolWrapper({ tool }: ToolWrapperProps) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [result, setResult] = useState<ToolResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [options, setOptions] = useState<Record<string, unknown>>(
    tool.defaultOptions || {}
  );

  // Execute the tool's logic function
  const handleExecute = useCallback(() => {
    try {
      const result = tool.logicFunction(input, options);
      setResult(result);
      if (result.output !== undefined) {
        setOutput(result.output);
      }
      if (result.error) {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    }
  }, [input, options, tool]);

  // Copy output to clipboard
  const handleCopy = useCallback(async () => {
    if (output) {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      toast({
        title: "Copied!",
        description: "Output copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
    }
  }, [output]);

  // Clear all
  const handleClear = useCallback(() => {
    setInput("");
    setOutput("");
    setResult(null);
  }, []);

  // Reset to defaults
  const handleReset = useCallback(() => {
    setOptions(tool.defaultOptions || {});
  }, [tool.defaultOptions]);

  // Check if this is a stats-only tool (no output text)
  const isStatsOnly = !("output" in (result || {})) && result?.stats;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Tool Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 mb-4">
          <tool.icon className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">{tool.title}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {tool.description}
        </p>
      </div>

      {/* Main Tool Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Input Section */}
        <Card className="relative">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-medium">Input</CardTitle>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClear}
                  disabled={!input}
                >
                  <RotateCcw className="h-4 w-4 mr-1" />
                  Clear
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Enter your text here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="min-h-[250px] resize-y font-mono text-sm rounded-xl border-2 focus:border-emerald-500 focus:ring-emerald-500/20"
            />
            <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
              <span>{input.length} characters</span>
              <span>{input.trim() ? input.trim().split(/\s+/).length : 0} words</span>
            </div>
          </CardContent>
        </Card>

        {/* Output Section */}
        <Card className="relative">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-medium">
                {isStatsOnly ? "Statistics" : "Output"}
              </CardTitle>
              <div className="flex items-center gap-2">
                {!isStatsOnly && output && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                  >
                    {copied ? (
                      <Check className="h-4 w-4 mr-1 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4 mr-1" />
                    )}
                    {copied ? "Copied!" : "Copy"}
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {isStatsOnly && result?.stats ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {Object.entries(result.stats).map(([key, value]) => (
                  <div
                    key={key}
                    className="p-4 rounded-xl bg-muted/50 text-center"
                  >
                    <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                      {value.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground capitalize">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Textarea
                placeholder="Output will appear here..."
                value={output}
                readOnly
                className="min-h-[250px] resize-y font-mono text-sm rounded-xl bg-muted/50"
              />
            )}
            {result?.stats && !isStatsOnly && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {Object.entries(result.stats).map(([key, value]) => (
                  <Badge key={key} variant="secondary" className="text-xs">
                    {key.replace(/([A-Z])/g, " $1").trim()}: {value.toLocaleString()}
                  </Badge>
                ))}
              </div>
            )}
            {result?.error && (
              <div className="mt-3 flex items-center gap-2 text-destructive text-sm">
                <AlertCircle className="h-4 w-4" />
                {result.error}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Tool Options */}
      <Card className="mb-8">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-medium">Options</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-4">
            {renderToolOptions(tool.id, options, setOptions)}
            <Button
              onClick={handleExecute}
              disabled={!input && !["lorem-ipsum-generator"].includes(tool.id)}
              className="bg-emerald-600 hover:bg-emerald-700 ml-auto"
            >
              Execute
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" onClick={handleReset}>
              Reset Options
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* SEO Content - FAQs and How to Use */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* How to Use */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">How to Use</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {tool.howToUse.map((step, index) => (
                <li key={index} className="flex gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-sm font-medium text-emerald-600">
                    {index + 1}
                  </div>
                  <span className="text-sm text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        {/* FAQs */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {tool.faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left text-sm font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>

      {/* Related Tools */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-lg font-medium">Related Tools</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {tool.keywords.slice(0, 6).map((keyword) => (
              <Badge key={keyword} variant="secondary">
                {keyword}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

/**
 * Render tool-specific options based on tool ID
 */
function renderToolOptions(
  toolId: string,
  options: Record<string, unknown>,
  setOptions: (opts: Record<string, unknown>) => void
) {
  switch (toolId) {
    case "case-converter":
      return (
        <div className="flex flex-wrap gap-2">
          {[
            { value: "uppercase", label: "UPPERCASE" },
            { value: "lowercase", label: "lowercase" },
            { value: "titlecase", label: "Title Case" },
            { value: "sentencecase", label: "Sentence case" },
            { value: "alternating", label: "aLtErNaTiNg" },
            { value: "inverse", label: "iNVERSE" },
          ].map((opt) => (
            <Button
              key={opt.value}
              variant={options.caseType === opt.value ? "default" : "outline"}
              size="sm"
              onClick={() => setOptions({ ...options, caseType: opt.value })}
              className={options.caseType === opt.value ? "bg-emerald-600 hover:bg-emerald-700" : ""}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      );

    case "lorem-ipsum-generator":
      return (
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium">Paragraphs:</label>
          <div className="flex gap-2">
            {[1, 2, 3, 5, 10].map((num) => (
              <Button
                key={num}
                variant={options.paragraphs === num ? "default" : "outline"}
                size="sm"
                onClick={() => setOptions({ ...options, paragraphs: num })}
                className={options.paragraphs === num ? "bg-emerald-600 hover:bg-emerald-700" : ""}
              >
                {num}
              </Button>
            ))}
          </div>
        </div>
      );

    case "remove-duplicate-lines":
      return (
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={options.caseSensitive as boolean}
              onChange={(e) => setOptions({ ...options, caseSensitive: e.target.checked })}
              className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm">Case Sensitive</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={options.trimWhitespace as boolean}
              onChange={(e) => setOptions({ ...options, trimWhitespace: e.target.checked })}
              className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm">Trim Whitespace</span>
          </label>
        </div>
      );

    case "text-reverser":
      return (
        <div className="flex flex-wrap gap-2">
          {[
            { value: "characters", label: "Characters" },
            { value: "words", label: "Words" },
            { value: "lines", label: "Lines" },
            { value: "sentences", label: "Sentences" },
          ].map((opt) => (
            <Button
              key={opt.value}
              variant={options.mode === opt.value ? "default" : "outline"}
              size="sm"
              onClick={() => setOptions({ ...options, mode: opt.value })}
              className={options.mode === opt.value ? "bg-emerald-600 hover:bg-emerald-700" : ""}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      );

    case "sort-lines":
      return (
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={options.reverse as boolean}
              onChange={(e) => setOptions({ ...options, reverse: e.target.checked })}
              className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm">Reverse Order (Z-A)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={options.caseSensitive as boolean}
              onChange={(e) => setOptions({ ...options, caseSensitive: e.target.checked })}
              className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm">Case Sensitive</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={options.removeEmpty as boolean}
              onChange={(e) => setOptions({ ...options, removeEmpty: e.target.checked })}
              className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm">Remove Empty Lines</span>
          </label>
        </div>
      );

    case "find-replace":
      return (
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Find:</label>
            <input
              type="text"
              value={options.find as string || ""}
              onChange={(e) => setOptions({ ...options, find: e.target.value })}
              placeholder="Text to find"
              className="px-3 py-1.5 text-sm border rounded-lg focus:border-emerald-500 focus:ring-emerald-500/20"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Replace:</label>
            <input
              type="text"
              value={options.replace as string || ""}
              onChange={(e) => setOptions({ ...options, replace: e.target.value })}
              placeholder="Replacement text"
              className="px-3 py-1.5 text-sm border rounded-lg focus:border-emerald-500 focus:ring-emerald-500/20"
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={options.caseSensitive as boolean}
              onChange={(e) => setOptions({ ...options, caseSensitive: e.target.checked })}
              className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm">Case Sensitive</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={options.useRegex as boolean}
              onChange={(e) => setOptions({ ...options, useRegex: e.target.checked })}
              className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-sm">Use Regex</span>
          </label>
        </div>
      );

    case "url-encoder":
      return (
        <div className="flex gap-2">
          <Button
            variant={options.mode === "encode" ? "default" : "outline"}
            size="sm"
            onClick={() => setOptions({ ...options, mode: "encode" })}
            className={options.mode === "encode" ? "bg-emerald-600 hover:bg-emerald-700" : ""}
          >
            Encode
          </Button>
          <Button
            variant={options.mode === "decode" ? "default" : "outline"}
            size="sm"
            onClick={() => setOptions({ ...options, mode: "decode" })}
            className={options.mode === "decode" ? "bg-emerald-600 hover:bg-emerald-700" : ""}
          >
            Decode
          </Button>
        </div>
      );

    default:
      return (
        <p className="text-sm text-muted-foreground">
          No additional options for this tool.
        </p>
      );
  }
}
