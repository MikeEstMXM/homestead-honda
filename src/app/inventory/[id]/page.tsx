import { notFound } from "next/navigation";
import Link from "next/link";
import { getVehicle } from "@/lib/vehicles";
import ImageGallery from "@/components/inventory/ImageGallery";
import StatusBadge from "@/components/inventory/StatusBadge";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const vehicle = getVehicle(id);
  if (!vehicle) return { title: "Not Found" };
  return {
    title: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
    description: vehicle.description || `${vehicle.year} ${vehicle.make} ${vehicle.model} - ${vehicle.status === "for_sale" ? "For Sale" : "Parting Out"}`,
  };
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = getVehicle(id);
  if (!vehicle) notFound();

  const parts = vehicle.parts_list
    ? vehicle.parts_list.split("\n").filter((p) => p.trim())
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/inventory"
        className="inline-flex items-center gap-2 text-sm text-hh-gray-text hover:text-hh-green transition-colors mb-6"
      >
        ← Back to Inventory
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ImageGallery images={vehicle.images} />

        <div>
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white uppercase">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h1>
            <StatusBadge status={vehicle.status} />
          </div>

          {(vehicle.trim || vehicle.chassis_code) && (
            <p className="mt-2 text-hh-gray-text">
              {vehicle.trim}
              {vehicle.trim && vehicle.chassis_code && " / "}
              {vehicle.chassis_code && (
                <span className="font-mono text-hh-green">{vehicle.chassis_code}</span>
              )}
            </p>
          )}

          {vehicle.description && (
            <div className="mt-6">
              <h2 className="font-heading text-lg font-bold text-white uppercase tracking-wider mb-2">
                Description
              </h2>
              <p className="text-hh-gray-text whitespace-pre-line">{vehicle.description}</p>
            </div>
          )}

          {parts.length > 0 && (
            <div className="mt-6">
              <h2 className="font-heading text-lg font-bold text-white uppercase tracking-wider mb-2">
                Available Parts
              </h2>
              <ul className="space-y-1">
                {parts.map((part, i) => (
                  <li key={i} className="flex items-center gap-2 text-hh-gray-text">
                    <span className="text-hh-green text-xs">▸</span>
                    {part.trim()}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8">
            <Link
              href={`/contact?vehicle=${vehicle.id}`}
              className="inline-flex items-center justify-center px-8 py-3 bg-hh-green text-black font-bold uppercase tracking-wider rounded transition-all hover:bg-hh-green-dim neon-glow"
            >
              Inquire About This Vehicle
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
