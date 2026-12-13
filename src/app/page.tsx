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

  return (
    <div className="min-h-screen flex flex-col bg-[#05070B] text-white">
      <Navbar onOpenInquiry={(mode) => setInquiryMode(mode)} />
      <main className="flex-1">
        <Hero onOpenInquiry={(mode) => setInquiryMode(mode)} />
        <EngineeringPillars />
        <ProductShowcase />
        <ProcessTimeline />
        <EnterpriseAndCta onOpenInquiry={(mode) => setInquiryMode(mode)} />
      </main>
      <Footer />

      <InquiryModal
        mode={inquiryMode}
        onClose={() => setInquiryMode(null)}
      />
    </div>
  );
}
