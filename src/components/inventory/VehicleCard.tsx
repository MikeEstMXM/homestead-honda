import Image from "next/image";
import Link from "next/link";
import StatusBadge from "./StatusBadge";
import type { VehicleWithImages } from "@/types";

export default function VehicleCard({ vehicle }: { vehicle: VehicleWithImages }) {
  const primaryImage = vehicle.images.find((img) => img.is_primary) || vehicle.images[0];

  return (
    <Link
      href={`/inventory/${vehicle.id}`}
      className="group block bg-hh-gray border border-hh-gray-light rounded-lg overflow-hidden transition-all hover:border-hh-green/50 hover:neon-glow-sm"
    >
      <div className="relative aspect-[4/3] bg-hh-dark overflow-hidden">
        {primaryImage ? (
          <Image
            src={`/images/uploads/${primaryImage.filename}`}
            alt={primaryImage.alt_text || `${vehicle.year} ${vehicle.make} ${vehicle.model}`}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-hh-gray-medium">
            <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        <div className="absolute top-2 right-2">
          <StatusBadge status={vehicle.status} />
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-heading text-lg font-bold text-white uppercase">
          {vehicle.year} {vehicle.make} {vehicle.model}
        </h3>
        {(vehicle.trim || vehicle.chassis_code) && (
          <p className="text-sm text-hh-gray-text mt-1">
            {vehicle.trim}
            {vehicle.trim && vehicle.chassis_code && " / "}
            {vehicle.chassis_code && (
              <span className="font-mono text-hh-green/70">{vehicle.chassis_code}</span>
            )}
          </p>
        )}
      </div>
    </Link>
  );
}
