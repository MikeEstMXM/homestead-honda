"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

const FILTERS = [
  { value: "", label: "All" },
  { value: "for_sale", label: "For Sale" },
  { value: "parting_out", label: "Parting Out" },
];

export default function StatusFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = searchParams.get("status") || "";

  function handleFilter(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("status", value);
    } else {
      params.delete("status");
    }
    router.push(`/inventory?${params.toString()}`);
  }

  return (
    <div className="flex gap-2">
      {FILTERS.map((filter) => (
        <button
          key={filter.value}
          onClick={() => handleFilter(filter.value)}
          className={cn(
            "px-4 py-2 text-sm font-bold uppercase tracking-wider rounded border transition-all",
            current === filter.value
              ? "border-hh-green bg-hh-green/10 text-hh-green"
              : "border-hh-gray-light text-hh-gray-text hover:border-hh-green/50 hover:text-white"
          )}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
