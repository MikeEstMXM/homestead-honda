import Link from "next/link";
import { listVehicles } from "@/lib/vehicles";
import StatusBadge from "@/components/inventory/StatusBadge";
import DeleteVehicleButton from "@/components/admin/DeleteVehicleButton";

export const dynamic = "force-dynamic";

export default function AdminInventoryPage() {
  const vehicles = listVehicles();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl font-bold text-white uppercase tracking-wider">
          Manage Inventory
        </h2>
        <Link
          href="/admin/inventory/new"
          className="px-6 py-2 bg-hh-green text-black font-bold uppercase tracking-wider rounded text-sm transition-all hover:bg-hh-green-dim"
        >
          + Add Vehicle
        </Link>
      </div>

      {vehicles.length === 0 ? (
        <div className="text-center py-16 bg-hh-gray rounded-lg border border-hh-gray-light">
          <p className="text-hh-gray-text">No vehicles yet.</p>
          <Link
            href="/admin/inventory/new"
            className="inline-block mt-4 text-sm text-hh-green hover:text-hh-green-dim"
          >
            Add your first vehicle →
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-hh-gray-light text-left">
                <th className="pb-3 text-xs font-bold text-hh-gray-text uppercase tracking-wider">Vehicle</th>
                <th className="pb-3 text-xs font-bold text-hh-gray-text uppercase tracking-wider">Chassis</th>
                <th className="pb-3 text-xs font-bold text-hh-gray-text uppercase tracking-wider">Status</th>
                <th className="pb-3 text-xs font-bold text-hh-gray-text uppercase tracking-wider">Featured</th>
                <th className="pb-3 text-xs font-bold text-hh-gray-text uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hh-gray-light">
              {vehicles.map((v) => (
                <tr key={v.id} className="hover:bg-hh-gray/50">
                  <td className="py-3">
                    <span className="font-semibold text-white">
                      {v.year} {v.make} {v.model}
                    </span>
                    {v.trim && (
                      <span className="text-hh-gray-text ml-1">{v.trim}</span>
                    )}
                  </td>
                  <td className="py-3">
                    <span className="font-mono text-sm text-hh-green/70">
                      {v.chassis_code || "—"}
                    </span>
                  </td>
                  <td className="py-3">
                    <StatusBadge status={v.status} />
                  </td>
                  <td className="py-3">
                    {v.featured ? (
                      <span className="text-hh-green text-sm">Yes</span>
                    ) : (
                      <span className="text-hh-gray-medium text-sm">No</span>
                    )}
                  </td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/inventory/${v.id}/edit`}
                        className="px-3 py-1 text-xs font-bold uppercase tracking-wider border border-hh-gray-light text-hh-gray-text rounded hover:border-hh-green hover:text-hh-green transition-colors"
                      >
                        Edit
                      </Link>
                      <DeleteVehicleButton vehicleId={v.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
