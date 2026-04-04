import { Suspense } from "react";
import InquiryForm from "@/components/contact/InquiryForm";
import SocialLinks from "@/components/contact/SocialLinks";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Homestead Hondas LLC about parts, vehicles, or general inquiries.",
};

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading text-4xl font-bold text-white uppercase tracking-wider mb-8">
        Contact <span className="text-hh-green">Us</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <div className="bg-hh-dark border border-hh-gray-light rounded-lg p-6">
            <h2 className="font-heading text-xl font-bold text-white uppercase tracking-wider mb-4">
              Send Us a Message
            </h2>
            <p className="text-sm text-hh-gray-text mb-6">
              Looking for a specific part? Have a question about a vehicle? Fill out
              the form below and we&apos;ll get back to you.
            </p>
            <Suspense>
              <InquiryForm />
            </Suspense>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-hh-dark border border-hh-gray-light rounded-lg p-6">
            <h2 className="font-heading text-xl font-bold text-white uppercase tracking-wider mb-4">
              Find Us Online
            </h2>
            <p className="text-sm text-hh-gray-text mb-4">
              Check out our listings and follow us for updates on new inventory.
            </p>
            <SocialLinks />
          </div>

          <div className="bg-hh-dark border border-hh-gray-light rounded-lg p-6">
            <h2 className="font-heading text-xl font-bold text-white uppercase tracking-wider mb-4">
              Response Time
            </h2>
            <p className="text-sm text-hh-gray-text">
              We typically respond within 24-48 hours. For urgent requests, reach out
              via our social media channels for a faster response.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
