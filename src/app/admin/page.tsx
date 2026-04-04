import Link from "next/link";
import { getVehicleCount } from "@/lib/vehicles";
import { getUnreadCount } from "@/lib/inquiries";

export const dynamic = "force-dynamic";

export default function AdminDashboard() {
  const counts = getVehicleCount();
  const unread = getUnreadCount();

  const stats = [
    { label: "Total Vehicles", value: counts.total, href: "/admin/inventory" },
    { label: "For Sale", value: counts.for_sale, href: "/admin/inventory" },
    { label: "Parting Out", value: counts.parting_out, href: "/admin/inventory" },
    { label: "Unread Inquiries", value: unread, href: "/admin/inquiries" },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="p-6 bg-hh-gray border border-hh-gray-light rounded-lg hover:border-hh-green/50 transition-all"
          >
            <p className="text-3xl font-bold text-hh-green">{stat.value}</p>
            <p className="text-sm text-hh-gray-text mt-1">{stat.label}</p>
          </Link>
        ))}
      </div>

      <div className="flex gap-4">
        <Link
          href="/admin/inventory/new"
          className="px-6 py-2.5 bg-hh-green text-black font-bold uppercase tracking-wider rounded text-sm transition-all hover:bg-hh-green-dim"
        >
          Add Vehicle
        </Link>
        <Link
          href="/admin/inquiries"
          className="px-6 py-2.5 border border-hh-green text-hh-green font-bold uppercase tracking-wider rounded text-sm transition-all hover:bg-hh-green/10"
        >
          View Inquiries
        </Link>
      </div>
    </div>
  );
}
