import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

/**
 * Not Found Page for Tools
 * 
 * Displayed when a tool slug doesn't match any existing tool.
 */
export default function ToolNotFound() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted mb-6">
        <AlertCircle className="h-8 w-8 text-muted-foreground" />
      </div>
      <h1 className="text-3xl font-bold mb-4">Tool Not Found</h1>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        The tool you're looking for doesn't exist or has been moved.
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
