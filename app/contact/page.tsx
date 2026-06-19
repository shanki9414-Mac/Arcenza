"use client";

import { Navbar } from "@/components/navbar";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactOptions } from "@/components/contact/contact-options";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactBookDemo } from "@/components/contact/contact-book-demo";
import { ContactWhyUs } from "@/components/contact/contact-why-us";
import { ContactOffice } from "@/components/contact/contact-office";
import { ContactSecurity } from "@/components/contact/contact-security";
import { ContactFaq } from "@/components/contact/contact-faq";
import { ContactCta } from "@/components/contact/contact-cta";

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050508] scroll-smooth">
      <div className="absolute top-0 inset-x-0 z-50">
        <Navbar />
      </div>
      
      <ContactHero />
      <ContactOptions />
      <ContactForm />
      <ContactBookDemo />
      <ContactWhyUs />
      <ContactOffice />
      <ContactSecurity />
      <ContactFaq />
      <ContactCta />
    </main>
  );
}
