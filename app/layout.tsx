import type { Metadata, Viewport } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.scss";
import AnimationProvider from "@/components/animation-provider";
import SiteHeader from "@/components/site-header";
import ScrollReveals from "@/components/scroll-reveals";
import { getSiteUrl } from "@/lib/site-url";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: "Danish Khan — Student Builder & Problem-Solver",
  description: "Danish Khan is a second-year Computer Science & Engineering student at IMS Engineering College, building thoughtful software, solving problems, and learning in community.",
  openGraph: {
    title: "Danish Khan — Student Builder & Problem-Solver",
    description: "A student builder exploring software engineering, full-stack development, C++ problem solving, and AI/ML.",
    type: "website",
    images: [{ url: "/images/danish-khan-portrait.jpeg", width: 900, height: 1200, alt: "Danish Khan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Danish Khan — The Future Is Built, Then Taught",
    description: "A student builder exploring software engineering, full-stack development, C++ problem solving, and AI/ML.",
    images: ["/images/danish-khan-portrait.jpeg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080707",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <AnimationProvider />
        <SiteHeader />
        {children}
        <ScrollReveals />
      </body>
    </html>
  );
}
