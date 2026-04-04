import VehicleCard from "./VehicleCard";
import type { VehicleWithImages } from "@/types";

export default function VehicleGrid({ vehicles }: { vehicles: VehicleWithImages[] }) {
  if (vehicles.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-hh-gray-text text-lg">No vehicles found.</p>
        <p className="text-hh-gray-medium text-sm mt-2">Check back soon for new inventory.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
}
