import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "../design-system/pixvora/tokens.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Pixvora: free high-resolution stock photos", template: "%s · Pixvora" },
  description: "Discover and download beautiful high-resolution photos, free for personal and commercial use.",
};

export const viewport: Viewport = { themeColor: "#F8FAFC" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
