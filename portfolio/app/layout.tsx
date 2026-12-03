import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialRail from "@/components/SocialRail";
import { site } from "@/lib/site";

const sans = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
// Logo typeface (from the Figma logo file)
const brand = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-brand", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: { default: `${site.name}: web design & development`, template: `%s · ${site.name}` },
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#030609" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${brand.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <SocialRail />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
