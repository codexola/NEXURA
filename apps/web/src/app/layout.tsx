import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { company } from "@/lib/content";

const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://nexura.jp"),
  title: {
    default: `${company.name} — International AI & Software Development in Tokyo`,
    template: `%s — ${company.name}`,
  },
  description: company.description,
  keywords: [
    "AI development",
    "software development",
    "offshore development",
    "Tokyo",
    "Japan",
    "SaaS",
    "machine learning",
    "distributed team",
  ],
  openGraph: {
    title: `${company.name} — International AI & Software Development`,
    description: company.description,
    type: "website",
    locale: "en_US",
    siteName: company.name,
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} min-h-screen bg-white`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
