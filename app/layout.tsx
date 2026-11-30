import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gladwyn S. Sencil — Aspiring Data & Machine Learning Engineer",
  description:
    "Portfolio of Gladwyn S. Sencil, a Computer Science senior in Laguna, PH. I build data pipelines and machine learning projects.",
  openGraph: {
    title: "Gladwyn S. Sencil — Aspiring Data & Machine Learning Engineer",
    description:
      "Portfolio of Gladwyn S. Sencil, a Computer Science senior in Laguna, PH. I build data pipelines and machine learning projects.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
