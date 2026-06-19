"use client";

import { Navbar } from "@/components/navbar";
import { ProductHero } from "@/components/product/product-hero";
import { ProductWhatIs } from "@/components/product/product-what-is";
import { ProductAiIntegration } from "@/components/product/product-ai-integration";
import { ProductAiRecruitment } from "@/components/product/product-ai-recruitment";
import { ProductAiAts } from "@/components/product/product-ai-ats";
import { ProductAiInterviewer } from "@/components/product/product-ai-interviewer";
import { ProductHrAssistant } from "@/components/product/product-hr-assistant";
import { ProductAttendance } from "@/components/product/product-attendance";
import { ProductPayroll } from "@/components/product/product-payroll";
import { ProductSelfService } from "@/components/product/product-self-service";
import { ProductPerformance } from "@/components/product/product-performance";
import { ProductAnalytics } from "@/components/product/product-analytics";
import { ProductAutomations } from "@/components/product/product-automations";
import { ProductSecurity } from "@/components/product/product-security";
import { ProductFeatureGrid } from "@/components/product/product-feature-grid";
import { ProductRoi } from "@/components/product/product-roi";
import { ProductTestimonials } from "@/components/product/product-testimonials";
import { ProductFaq } from "@/components/product/product-faq";
import { ProductCta } from "@/components/product/product-cta";

export default function ProductPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050508] scroll-smooth">
      <div className="absolute top-0 inset-x-0 z-50">
        <Navbar />
      </div>
      
      <ProductHero />
      <ProductWhatIs />
      <ProductAiIntegration />
      <ProductAiRecruitment />
      <ProductAiAts />
      <ProductAiInterviewer />
      <ProductHrAssistant />
      <ProductAttendance />
      <ProductPayroll />
      <ProductSelfService />
      <ProductPerformance />
      <ProductAnalytics />
      <ProductAutomations />
      <ProductSecurity />
      <ProductFeatureGrid />
      <ProductRoi />
      <ProductTestimonials />
      <ProductFaq />
      <ProductCta />
    </main>
  );
}
