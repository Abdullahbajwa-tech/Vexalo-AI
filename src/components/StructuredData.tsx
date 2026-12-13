import React from "react";
import { VEXEL_VERTICALS } from "@/lib/vexel-data";

export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Vexalo AI",
    url: "https://vexalo-ai.vercel.app",
    logo: "https://vexalo-ai.vercel.app/vexel-logo.svg",
    description:
      "Vexalo AI is an applied AI development studio designing specialized voice, chat, and workflow automation products across high-value service industries.",
    founder: {
      "@type": "Person",
      name: "Abdullah Bajwa",
    },
    sameAs: ["https://github.com/Abdullahbajwa-tech/Vexalo-AI"],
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
        url: `https://vexalo-ai.vercel.app/ecosystem?vertical=${product.id}`,
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          price: product.price.replace(/[^0-9.]/g, "") || "49",
        },
      },
    })),
  };

  return (
    <>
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
    </>
  );
}
