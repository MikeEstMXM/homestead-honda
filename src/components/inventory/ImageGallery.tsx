"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { VehicleImage } from "@/types";

export default function ImageGallery({ images }: { images: VehicleImage[] }) {
  const sorted = [...images].sort((a, b) => {
    if (a.is_primary && !b.is_primary) return -1;
    if (!a.is_primary && b.is_primary) return 1;
    return a.sort_order - b.sort_order;
  });

  const [selected, setSelected] = useState(0);

  if (sorted.length === 0) {
    return (
      <div className="aspect-[4/3] bg-hh-gray rounded-lg flex items-center justify-center">
        <p className="text-hh-gray-medium">No images available</p>
      </div>
    );
  }

  return (
    <div>
      <div className="relative aspect-[4/3] bg-hh-dark rounded-lg overflow-hidden">
        <Image
          src={`/images/uploads/${sorted[selected].filename}`}
          alt={sorted[selected].alt_text || "Vehicle image"}
          fill
          className="object-contain"
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority
        />
      </div>
      {sorted.length > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
          {sorted.map((img, i) => (
            <button
              key={img.id}
              onClick={() => setSelected(i)}
              className={cn(
                "relative flex-shrink-0 w-20 h-16 rounded overflow-hidden border-2 transition-all",
                i === selected
                  ? "border-hh-green neon-glow-sm"
                  : "border-hh-gray-light hover:border-hh-green/50"
              )}
            >
              <Image
                src={`/images/uploads/${img.filename}`}
                alt={img.alt_text || "Thumbnail"}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
