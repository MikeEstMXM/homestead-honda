"use client";

import { useState } from "react";
import Image from "next/image";
import type { VehicleImage } from "@/types";

interface ImageUploaderProps {
  existingImages: VehicleImage[];
  vehicleId?: string;
}

export default function ImageUploader({ existingImages, vehicleId }: ImageUploaderProps) {
  const [images, setImages] = useState(existingImages);
  const [previews, setPreviews] = useState<string[]>([]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;

    const newPreviews: string[] = [];
    for (const file of files) {
      newPreviews.push(URL.createObjectURL(file));
    }
    setPreviews(newPreviews);
  }

  async function handleDeleteExisting(imageId: string) {
    if (!vehicleId) return;
    if (!confirm("Delete this image?")) return;

    const res = await fetch(`/api/vehicles/${vehicleId}/images/${imageId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setImages(images.filter((img) => img.id !== imageId));
    }
  }

  return (
    <div>
      <label className="block text-sm font-semibold text-white mb-2">Images</label>

      {/* Existing images */}
      {images.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-4">
          {images.map((img) => (
            <div
              key={img.id}
              className="relative group w-24 h-20 rounded overflow-hidden border border-hh-gray-light"
            >
              <Image
                src={`/images/uploads/${img.filename}`}
                alt={img.alt_text || "Vehicle image"}
                fill
                className="object-cover"
                sizes="96px"
              />
              <button
                type="button"
                onClick={() => handleDeleteExisting(img.id)}
                className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
              >
                <svg className="w-5 h-5 text-hh-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
              {img.is_primary === 1 && (
                <span className="absolute bottom-0 left-0 right-0 bg-hh-green/90 text-black text-[10px] font-bold text-center py-0.5">
                  PRIMARY
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* New file previews */}
      {previews.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-4">
          {previews.map((src, i) => (
            <div
              key={i}
              className="relative w-24 h-20 rounded overflow-hidden border border-hh-green/30"
            >
              <Image src={src} alt="Preview" fill className="object-cover" sizes="96px" />
              <span className="absolute bottom-0 left-0 right-0 bg-hh-green/20 text-hh-green text-[10px] font-bold text-center py-0.5">
                NEW
              </span>
            </div>
          ))}
        </div>
      )}

      <input
        id="image-files"
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="block w-full text-sm text-hh-gray-text file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-bold file:bg-hh-gray-light file:text-white hover:file:bg-hh-gray-medium file:transition-colors file:cursor-pointer"
      />
      <p className="text-xs text-hh-gray-medium mt-1">
        JPG, PNG, or WebP. Max 10MB per file.
      </p>
    </div>
  );
}
