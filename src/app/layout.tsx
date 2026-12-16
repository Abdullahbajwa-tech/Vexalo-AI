import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { StructuredData } from "@/components/StructuredData";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://vexalo-ai.vercel.app";

export const viewport: Viewport = {
  themeColor: "#05070B",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vexalo AI — Building Autonomous AI Systems for Modern Businesses",
    template: "%s | Vexalo AI",
  },
  description:
    "Vexalo AI is an applied AI development studio founded by Muhammed Abdullah Bajwa, designing 24/7 autonomous voice, chat, and workflow automation systems across Dental (SmileDesk), Real Estate (KeyDesk), MedSpa (GlowDesk), Legal (CaseDesk), and Agencies (Vexalo Partners).",
  keywords: [
    "Vexalo AI",
    "autonomous AI systems",
    "AI receptionist",
    "AI voice agent",
    "AI appointment booking",
    "SmileDesk",
    "ChairFill",
    "Recall AI",
    "KeyDesk",
    "LeadKey",
    "Showing AI",
    "GlowDesk",
    "BookBeauty",
    "CaseDesk",
    "Counsel AI",
    "Intake Pro",
    "Vexalo Partners",
    "WhiteDesk",
    "white-label AI receptionist",
    "Muhammed Abdullah Bajwa",
    "Vexalo AI founder",
  ],
  authors: [{ name: "Muhammed Abdullah Bajwa" }],
  creator: "Vexalo AI",
  publisher: "Vexalo AI",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Vexalo AI",
    title: "Vexalo AI — Building Autonomous AI Systems for Modern Businesses",
    description:
      "Applied AI development studio founded by Muhammed Abdullah Bajwa — building 24/7 autonomous voice, chat, and scheduling platforms deployed in 7 days.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vexalo AI — Building Autonomous AI Systems for Modern Businesses",
    description:
      "Applied AI development studio founded by Muhammed Abdullah Bajwa — building 24/7 autonomous voice, chat, and scheduling platforms deployed in 7 days.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "P2fnIDbv9ZFLJpQgNfSZbeq_ajlzU99L-92o8J1dMVY",
    other: {
      "msvalidate.01": "256AC4DFE903004AAB717823FE32E27A",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#05070B] text-white flex flex-col">
        <StructuredData />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
