"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Inquiry } from "@/types";

export default function InquiryList({ inquiries }: { inquiries: Inquiry[] }) {
  const router = useRouter();
  const [expanded, setExpanded] = useState<string | null>(null);

  async function handleMarkRead(id: string) {
    await fetch(`/api/inquiries/${id}`, { method: "PUT" });
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this inquiry?")) return;
    await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="space-y-3">
      {inquiries.map((inq) => (
        <div
          key={inq.id}
          className={cn(
            "bg-hh-gray border rounded-lg overflow-hidden transition-colors",
            inq.read ? "border-hh-gray-light" : "border-hh-green/30"
          )}
        >
          <button
            onClick={() => {
              setExpanded(expanded === inq.id ? null : inq.id);
              if (!inq.read) handleMarkRead(inq.id);
            }}
            className="w-full flex items-center justify-between p-4 text-left hover:bg-hh-gray-light/50 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              {!inq.read && (
                <span className="flex-shrink-0 w-2 h-2 rounded-full bg-hh-green" />
              )}
              <div className="min-w-0">
                <p className="font-semibold text-white truncate">{inq.name}</p>
                <p className="text-xs text-hh-gray-text truncate">{inq.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              {inq.vehicle_ref && (
                <span className="text-xs font-mono text-hh-green/70 hidden sm:block">
                  {inq.vehicle_ref}
                </span>
              )}
              <span className="text-xs text-hh-gray-medium">
                {new Date(inq.created_at).toLocaleDateString()}
              </span>
              <svg
                className={cn(
                  "w-4 h-4 text-hh-gray-text transition-transform",
                  expanded === inq.id && "rotate-180"
                )}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </button>

          {expanded === inq.id && (
            <div className="px-4 pb-4 border-t border-hh-gray-light">
              <div className="mt-3 space-y-2">
                {inq.vehicle_ref && (
                  <p className="text-sm">
                    <span className="text-hh-gray-text">Vehicle/Part:</span>{" "}
                    <span className="text-hh-green font-mono">{inq.vehicle_ref}</span>
                  </p>
                )}
                <p className="text-sm text-hh-gray-text whitespace-pre-line">
                  {inq.message}
                </p>
              </div>
              <div className="mt-4 flex gap-2">
                <a
                  href={`mailto:${inq.email}?subject=RE: Homestead Hondas Inquiry`}
                  className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-hh-green text-black rounded transition-all hover:bg-hh-green-dim"
                >
                  Reply via Email
                </a>
                <button
                  onClick={() => handleDelete(inq.id)}
                  className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider border border-hh-gray-light text-hh-gray-text rounded hover:border-hh-red hover:text-hh-red transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
