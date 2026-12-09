import type { Metadata } from "next";
import { Inter, Lora, Gabarito } from "next/font/google";
import { landingData } from "@/data/landing.data";
import "./globals.css";
import { MotionProvider } from "@/components/animate/reveal";
import "../components/landing/landing.css";
import "../components/landing/landing-lower.css";
import "../components/landing/landing-tablet.css";
import "../components/landing/landing-mobile.css";
import "../components/landing/landing-mobile-sections.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const gabarito = Gabarito({
  variable: "--font-gabarito",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: landingData.metadata.title,
  description: landingData.metadata.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} ${gabarito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><MotionProvider>{children}</MotionProvider></body>
    </html>
  );
}
