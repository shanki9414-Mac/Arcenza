"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { PricingHero } from "@/components/pricing/pricing-hero";
import { PricingCards } from "@/components/pricing/pricing-cards";
import { PricingComparison } from "@/components/pricing/pricing-comparison";
import { PricingAiCredits } from "@/components/pricing/pricing-ai-credits";
import { PricingRoiCalculator } from "@/components/pricing/pricing-roi-calculator";
import { PricingTrust } from "@/components/pricing/pricing-trust";
import { PricingFaq } from "@/components/pricing/pricing-faq";
import { PricingCta } from "@/components/pricing/pricing-cta";

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <main className="flex min-h-screen flex-col bg-[#050508]">
      <div className="absolute top-0 inset-x-0 z-50">
        <Navbar />
      </div>
      
      <PricingHero isYearly={isYearly} setIsYearly={setIsYearly} />
      <PricingCards isYearly={isYearly} />
      <PricingComparison />
      <PricingAiCredits />
      <PricingRoiCalculator />
      <PricingTrust />
      <PricingFaq />
      <PricingCta />
    </main>
  );
}
