import { notFound } from "next/navigation";
import { getVehicle } from "@/lib/vehicles";
import VehicleForm from "@/components/admin/VehicleForm";

export const dynamic = "force-dynamic";

export default async function EditVehiclePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = getVehicle(id);
  if (!vehicle) notFound();

  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-white uppercase tracking-wider mb-6">
        Edit Vehicle
      </h2>
      <VehicleForm vehicle={vehicle} />
    </div>
  );
}
