import VehicleForm from "@/components/admin/VehicleForm";

export default function NewVehiclePage() {
  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-white uppercase tracking-wider mb-6">
        Add New Vehicle
      </h2>
      <VehicleForm />
    </div>
  );
}
