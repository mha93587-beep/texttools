"use client";

import Link from "next/link";
import { useState } from "react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Sun,
  Moon,
  Menu,
  Search,
  X,
  Wrench,
} from "lucide-react";

/**
 * Header Component
 * 
 * Professional header with logo, navigation, theme toggle, and search.
 * Fully responsive with mobile menu support.
 */
export function Header() {
  const { theme, setTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
            <Wrench className="h-5 w-5" />
          </div>
          <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            TextTools
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/#tools"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            All Tools
          </Link>
          <Link
            href="/#text-tools"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Text Tools
          </Link>
          <Link
            href="/#formatting-tools"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Formatting
          </Link>
          <Link
            href="/#utility-tools"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Utilities
          </Link>
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          {/* Search Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSearchOpen(!searchOpen)}
            className="hidden sm:flex"
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </Button>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link
                  href="/#tools"
                  className="text-lg font-medium hover:text-emerald-600 transition-colors"
                >
                  All Tools
                </Link>
                <Link
                  href="/#text-tools"
                  className="text-lg font-medium hover:text-emerald-600 transition-colors"
                >
                  Text Tools
                </Link>
                <Link
                  href="/#formatting-tools"
                  className="text-lg font-medium hover:text-emerald-600 transition-colors"
                >
                  Formatting
                </Link>
                <Link
                  href="/#utility-tools"
                  className="text-lg font-medium hover:text-emerald-600 transition-colors"
                >
                  Utilities
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Search Bar (Expandable) */}
      {searchOpen && (
        <div className="border-t px-4 py-3">
          <div className="container mx-auto max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
