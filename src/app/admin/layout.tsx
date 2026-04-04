import { isAuthenticated } from "@/lib/auth";
import LoginForm from "@/components/admin/LoginForm";
import Link from "next/link";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authed = await isAuthenticated();

  if (!authed) {
    return <LoginForm />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-hh-gray-light">
        <h1 className="font-heading text-2xl font-bold text-white uppercase tracking-wider">
          Admin <span className="text-hh-green">Dashboard</span>
        </h1>
        <nav className="flex gap-4">
          <Link
            href="/admin"
            className="text-sm font-semibold text-hh-gray-text hover:text-hh-green transition-colors uppercase tracking-wider"
          >
            Overview
          </Link>
          <Link
            href="/admin/inventory"
            className="text-sm font-semibold text-hh-gray-text hover:text-hh-green transition-colors uppercase tracking-wider"
          >
            Inventory
          </Link>
          <Link
            href="/admin/inquiries"
            className="text-sm font-semibold text-hh-gray-text hover:text-hh-green transition-colors uppercase tracking-wider"
          >
            Inquiries
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-hh-gray-text hover:text-white transition-colors uppercase tracking-wider"
          >
            View Site
          </Link>
        </nav>
      </div>
      {children}
    </div>
  );
}
