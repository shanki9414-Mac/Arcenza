"use client";

import { Navbar } from "@/components/navbar";
import { WhiteLabelHero } from "@/components/white-label/white-label-hero";
import { WhiteLabelOpportunity } from "@/components/white-label/white-label-opportunity";
import { WhiteLabelWhatYouReceive } from "@/components/white-label/white-label-what-you-receive";
import { WhiteLabelAiEmployee } from "@/components/white-label/white-label-ai-employee";
import { WhiteLabelRevenueStreams } from "@/components/white-label/white-label-revenue-streams";
import { WhiteLabelSetPricing } from "@/components/white-label/white-label-set-pricing";
import { WhiteLabelProfitCalculator } from "@/components/white-label/white-label-profit-calculator";
import { WhiteLabelFeatures } from "@/components/white-label/white-label-features";
import { WhiteLabelImplementation } from "@/components/white-label/white-label-implementation";
import { WhiteLabelPricing } from "@/components/white-label/white-label-pricing";
import { WhiteLabelComparison } from "@/components/white-label/white-label-comparison";
import { WhiteLabelPowerfulMessaging } from "@/components/white-label/white-label-powerful-messaging";
import { WhiteLabelFaq } from "@/components/white-label/white-label-faq";
import { WhiteLabelCta } from "@/components/white-label/white-label-cta";

export default function WhiteLabelPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050508] scroll-smooth">
      <div className="absolute top-0 inset-x-0 z-50">
        <Navbar />
      </div>
      
      <WhiteLabelHero />
      <WhiteLabelOpportunity />
      <WhiteLabelWhatYouReceive />
      <WhiteLabelAiEmployee />
      <WhiteLabelRevenueStreams />
      <WhiteLabelSetPricing />
      <WhiteLabelProfitCalculator />
      <WhiteLabelFeatures />
      <WhiteLabelImplementation />
      <WhiteLabelPricing />
      <WhiteLabelComparison />
      <WhiteLabelPowerfulMessaging />
      <WhiteLabelFaq />
      <WhiteLabelCta />
    </main>
  );
}
