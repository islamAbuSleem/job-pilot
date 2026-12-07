import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const TITLE = "JobPilot — Job hunting, made easy";
const DESCRIPTION =
  "JobPilot finds the jobs, researches the companies, and gives you everything you need to stand out.";
const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "JobPilot — Job hunting is hard. Your tools shouldn't be.",
};

// Relative canonical/OG URLs need an absolute base; deploys set
// NEXT_PUBLIC_APP_URL, and builds without it fall back to the production URL.
const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://job-pilot.islamabusleem.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "JobPilot",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#7c5cfc",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
