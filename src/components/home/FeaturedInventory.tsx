import Link from "next/link";
import VehicleGrid from "@/components/inventory/VehicleGrid";
import type { VehicleWithImages } from "@/types";

export default function FeaturedInventory({
  vehicles,
}: {
  vehicles: VehicleWithImages[];
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-heading text-3xl font-bold text-white uppercase tracking-wider">
          Featured <span className="text-hh-green">Inventory</span>
        </h2>
        <Link
          href="/inventory"
          className="text-sm font-semibold text-hh-green hover:text-hh-green-dim transition-colors uppercase tracking-wider"
        >
          View All →
        </Link>
      </div>
      <VehicleGrid vehicles={vehicles} />
    </section>
  );
}
