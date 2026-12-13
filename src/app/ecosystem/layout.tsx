import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Vexalo Ecosystem — Industry AI Platforms (SmileDesk, KeyDesk, GlowDesk, CaseDesk)",
  description:
    "Explore and launch Vexalo AI's 24/7 autonomous AI receptionists: SmileDesk (Dental), KeyDesk (Real Estate), GlowDesk (MedSpa & Salon), CaseDesk (Legal), and Vexalo Partners (White-Label Agency).",
  alternates: {
    canonical: "/ecosystem",
  },
  openGraph: {
    title: "Vexalo Ecosystem — Industry AI Platforms by Vexalo AI",
    description:
      "Select your industry AI receptionist and deploy in 7 days: SmileDesk, KeyDesk, GlowDesk, CaseDesk, and Vexalo Partners.",
    url: "https://vexalo-ai.vercel.app/ecosystem",
  },
};

export default function EcosystemLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
