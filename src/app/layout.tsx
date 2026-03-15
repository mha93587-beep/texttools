import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Font configuration
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "TextTools - Free Online Text & Content Tools",
    template: "%s | TextTools",
  },
  description: "Free online text and content tools for writers, developers, and content creators. Word counter, case converter, duplicate remover, lorem ipsum generator, and more. Fast, private, no registration required.",
  keywords: ["text tools", "word counter", "case converter", "lorem ipsum", "text editor", "content tools", "online tools", "free tools"],
  authors: [{ name: "TextTools Team" }],
  creator: "TextTools",
  publisher: "TextTools",
  metadataBase: new URL("https://texttools.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://texttools.dev",
    siteName: "TextTools",
    title: "TextTools - Free Online Text & Content Tools",
    description: "Free online text and content tools for writers, developers, and content creators.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TextTools - Free Online Text & Content Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TextTools - Free Online Text & Content Tools",
    description: "Free online text and content tools for writers, developers, and content creators.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <div className="relative min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
