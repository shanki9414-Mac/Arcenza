"use client";

import { AuthShowcase } from "@/components/auth/auth-showcase";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen bg-[#0a0a0f]">
      {/* Left Panel - Hidden on Mobile */}
      <div className="hidden lg:flex flex-col w-1/2 border-r border-white/10">
        <AuthShowcase />
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 sm:p-12">
        <LoginForm />
      </div>
    </main>
  );
}
