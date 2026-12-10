import type { Metadata } from "next";
import { Inter, Lora, Gabarito } from "next/font/google";
import { landingData } from "@/data/landing.data";
import "./style.css";
import { MotionProvider } from "@/components/animate/reveal";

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
      className={`${inter.variable} ${lora.variable} ${gabarito.variable} app-html`}
    >
      <body className="app-body"><MotionProvider>{children}</MotionProvider></body>
    </html>
  );
}
