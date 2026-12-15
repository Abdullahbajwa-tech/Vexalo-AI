"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { EngineeringPillars } from "@/components/EngineeringPillars";
import { ProductShowcase } from "@/components/ProductShowcase";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { EnterpriseAndCta } from "@/components/EnterpriseAndCta";
import { Footer } from "@/components/Footer";
import { InquiryModal, type InquiryMode } from "@/components/InquiryModal";

export default function HomePage() {
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>(null);
  const [selectedVertical, setSelectedVertical] = useState<string>(
    "SmileDesk (Dental)"
  );

  const openInquiry = (
    mode: Exclude<InquiryMode, null>,
    verticalName?: string
  ) => {
    if (verticalName) {
      setSelectedVertical(verticalName);
    }
    setInquiryMode(mode);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#05070B] text-white">
      <Navbar onOpenInquiry={(mode) => openInquiry(mode)} />
      <main className="flex-1">
        <Hero onOpenInquiry={(mode) => openInquiry(mode)} />
        <EngineeringPillars />
        <ProductShowcase onOpenInquiry={openInquiry} />
        <ProcessTimeline />
        <EnterpriseAndCta onOpenInquiry={(mode) => openInquiry(mode)} />
      </main>
      <Footer />

      <InquiryModal
        key={`${inquiryMode ?? "closed"}-${selectedVertical}`}
        mode={inquiryMode}
        onClose={() => setInquiryMode(null)}
        defaultVertical={selectedVertical}
      />
    </div>
  );
}
