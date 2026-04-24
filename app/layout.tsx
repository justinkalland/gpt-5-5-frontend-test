import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AURELIA PRIVATE JOURNEYS | Bespoke Luxury Travel",
  description:
    "Ultra-premium private journeys, residences, and rare experiences for design-conscious global travelers.",
  metadataBase: new URL("https://aurelia-private-journeys.vercel.app"),
  openGraph: {
    title: "AURELIA PRIVATE JOURNEYS",
    description:
      "Private itineraries, rare access, and design-led residences composed with cinematic discretion.",
    type: "website",
    images: [{ url: "/images/hero-coast.jpg", width: 1672, height: 941 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#181614",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
