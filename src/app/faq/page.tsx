import { FAQ_ITEMS } from "@/lib/constants";
import AccordionItem from "@/components/faq/AccordionItem";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Homestead Hondas parts and vehicles.",
};

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading text-4xl font-bold text-white uppercase tracking-wider mb-8">
        Frequently Asked <span className="text-hh-green">Questions</span>
      </h1>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, i) => (
          <AccordionItem key={i} question={item.question} answer={item.answer} />
        ))}
      </div>

      <div className="mt-12 p-6 bg-hh-gray border border-hh-gray-light rounded-lg text-center">
        <p className="text-hh-gray-text">
          Still have questions? We&apos;re happy to help.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center mt-4 px-6 py-2 bg-hh-green text-black font-bold uppercase tracking-wider rounded text-sm transition-all hover:bg-hh-green-dim"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
