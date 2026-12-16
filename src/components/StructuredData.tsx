import React from "react";
import { VEXEL_VERTICALS } from "@/lib/vexel-data";

export function StructuredData() {
  const founderSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muhammed Abdullah Bajwa",
    jobTitle: "Founder",
    url: "https://vexalo-ai.vercel.app/#about",
    image: "https://vexalo-ai.vercel.app/muhammed-abdullah-bajwa.jpg",
    worksFor: {
      "@type": "Organization",
      name: "Vexalo AI",
      url: "https://vexalo-ai.vercel.app",
    },
    sameAs: [
      "https://www.linkedin.com/in/abdullah-bajwa-dev/",
      "https://github.com/Abdullahbajwa-tech",
    ],
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vexalo AI",
    url: "https://vexalo-ai.vercel.app",
    logo: "https://vexalo-ai.vercel.app/vexalo-logo.jpg",
    description:
      "Vexalo AI is an applied AI development studio designing specialized voice, chat, and workflow automation products across high-value service industries.",
    founder: {
      "@type": "Person",
      name: "Muhammed Abdullah Bajwa",
      url: "https://www.linkedin.com/in/abdullah-bajwa-dev/",
      image: "https://vexalo-ai.vercel.app/muhammed-abdullah-bajwa.jpg",
    },
    sameAs: [
      "https://github.com/Abdullahbajwa-tech/Vexalo-AI",
      "https://www.linkedin.com/company/vexalo-ai/",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Vexalo AI",
    url: "https://vexalo-ai.vercel.app",
    description:
      "Building Autonomous AI Systems for Modern Businesses — 24/7 AI receptionists, scheduling, and vertical AI infrastructure.",
  };

  const softwareSuiteSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Vexalo AI Product Ecosystem",
    itemListElement: VEXEL_VERTICALS.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: product.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: product.tagline,
        url: "https://vexalo-ai.vercel.app/#products",
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          price: product.price.replace(/[^0-9.]/g, "") || "50",
        },
      },
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is Vexalo AI?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vexalo AI is an applied AI development studio founded by Muhammed Abdullah Bajwa that builds 24/7 autonomous voice, chat, and appointment-booking systems for service businesses.",
        },
      },
      {
        "@type": "Question",
        name: "Who is the founder of Vexalo AI?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vexalo AI was founded and is managed by Muhammed Abdullah Bajwa.",
        },
      },
      {
        "@type": "Question",
        name: "How fast does Vexalo AI deploy a custom AI receptionist?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vexalo AI completes domain training, custom UI and voice/chat integration, and live deployment in 7 days with ongoing monthly management.",
        },
      },
      {
        "@type": "Question",
        name: "What products are part of the Vexalo AI ecosystem?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Vexalo AI ecosystem includes SmileDesk (ChairFill & Recall AI) for Dental Clinics, KeyDesk (LeadKey & Showing AI) for Real Estate, GlowDesk (BookBeauty) for MedSpas & Salons, CaseDesk (Counsel AI & Intake Pro) for Law Firms, and Vexalo Partners (WhiteDesk & Resell) for Marketing Agencies.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(founderSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSuiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
    </>
  );
}
