import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { EntranceExperience } from "@/components/loading/EntranceExperience";
import { FloatingWhatsApp } from "@/components/projects/FloatingWhatsApp";
import { ScrollRevealOrchestrator } from "@/components/motion/ScrollRevealOrchestrator";
import { SITE_METADATA } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  keywords: [...SITE_METADATA.keywords],
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) }
    : {}),
  robots: { index: true, follow: true },
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? { alternates: { canonical: "/" } }
    : {}),
  openGraph: {
    type: "website",
    siteName: "Spoorthy Developers",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
  },
  twitter: {
    card: "summary",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased entrance-pending">
      <body className="min-h-full flex flex-col bg-navy-950 text-ivory-50">
        <EntranceExperience />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <FloatingWhatsApp />
        <ScrollRevealOrchestrator />
      </body>
    </html>
  );
}
