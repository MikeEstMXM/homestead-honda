"use client";

import { useRouter } from "next/navigation";

export default function DeleteVehicleButton({ vehicleId }: { vehicleId: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this vehicle? This cannot be undone.")) {
      return;
    }

    const res = await fetch(`/api/vehicles/${vehicleId}`, { method: "DELETE" });
    if (res.ok) {
      router.refresh();
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="px-3 py-1 text-xs font-bold uppercase tracking-wider border border-hh-gray-light text-hh-gray-text rounded hover:border-hh-red hover:text-hh-red transition-colors"
    >
      Delete
    </button>
  );
}
