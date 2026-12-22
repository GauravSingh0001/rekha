import type { Metadata } from "next";
import { Pacifico, Playfair_Display, Nunito } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteConfig } from "@/content/site";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-pacifico",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
  variable: "--font-playfair-display",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-nunito",
});

const isProduction = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "The Flour Garden Bakery: Pastries, Cakes and Sourdough",
    template: "%s | The Flour Garden Bakery",
  },
  description:
    "Artisanal pastries, handcrafted cakes and sourdough, baked fresh every day.",
  robots: isProduction
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    title: "The Flour Garden Bakery: Pastries, Cakes and Sourdough",
    description:
      "Artisanal pastries, handcrafted cakes and sourdough, baked fresh every day.",
    url: siteConfig.siteUrl,
    images: [
      {
        url: "/images/og/home.jpg",
        width: 1200,
        height: 630,
        alt: "The Flour Garden Bakery assorted pastries and cakes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Flour Garden Bakery: Pastries, Cakes and Sourdough",
    description:
      "Artisanal pastries, handcrafted cakes and sourdough, baked fresh every day.",
    images: ["/images/og/home.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${pacifico.variable} ${playfairDisplay.variable} ${nunito.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[var(--color-cream)] text-[var(--color-cocoa-800)] font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--color-cocoa-900)] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <AnnouncementBar message={siteConfig.announcement} />

        <SiteHeader
          shortName={siteConfig.shortName}
          navItems={siteConfig.nav}
          orderUrl={siteConfig.orderUrl}
        />

        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>

        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
