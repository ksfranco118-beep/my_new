import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#8B5CF6",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Dev Web Burkina | Portfolio Expert Next.js",
  description: "Développeur Fullstack basé à Ouagadougou. Expert Next.js, React et Design UX/UI moderne.",
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "fr_BF",
    url: "https://votre-portfolio.com",
    title: "Expert Web Ouagadougou",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.className} bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 transition-colors duration-300`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}