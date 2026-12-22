import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jim's Delhi Club | Stobswell, Dundee",
  description:
    "Unofficial concept website for Jim's Delhi Club, an independent walk-in Indian-inspired street-food micro-deli at 72 Albert Street, Dundee.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable}`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
