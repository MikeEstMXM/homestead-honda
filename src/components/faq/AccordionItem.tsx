"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export default function AccordionItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-hh-gray-light rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left bg-hh-gray hover:bg-hh-gray-light transition-colors"
      >
        <span className="font-heading text-lg font-bold text-white uppercase tracking-wider pr-4">
          {question}
        </span>
        <svg
          className={cn(
            "w-5 h-5 text-hh-green flex-shrink-0 transition-transform",
            isOpen && "rotate-180"
          )}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="p-5 bg-hh-dark text-hh-gray-text border-t border-hh-gray-light">
          {answer}
        </div>
      )}
    </div>
  );
}
