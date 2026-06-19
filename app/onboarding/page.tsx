"use client";

import { OnboardingFlow } from "@/components/auth/onboarding-flow";

export default function OnboardingPage() {
  return (
    <main className="flex min-h-screen bg-[#050508] items-center justify-center p-4 py-20 relative overflow-hidden">
      {/* Abstract Backgrounds */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-to-b from-[#a855f7]/20 to-transparent rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-t from-[#22d3ee]/20 to-transparent rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-30 pointer-events-none" />
      </div>

      <div className="relative z-10 w-full">
        <OnboardingFlow />
      </div>
    </main>
  );
}
