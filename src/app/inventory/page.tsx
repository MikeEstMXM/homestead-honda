import { Suspense } from "react";
import { listVehicles } from "@/lib/vehicles";
import VehicleGrid from "@/components/inventory/VehicleGrid";
import StatusFilter from "@/components/inventory/StatusFilter";
import type { Metadata } from "next";
import type { VehicleStatus } from "@/types";

export const metadata: Metadata = {
  title: "Inventory",
  description: "Browse our current inventory of vintage Honda vehicles and parts.",
};

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const status = params.status as VehicleStatus | undefined;
  const vehicles = listVehicles(status ? { status } : undefined);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <h1 className="font-heading text-4xl font-bold text-white uppercase tracking-wider">
          Inventory
        </h1>
        <Suspense>
          <StatusFilter />
        </Suspense>
      </div>
      <VehicleGrid vehicles={vehicles} />
    </div>
  );
}
