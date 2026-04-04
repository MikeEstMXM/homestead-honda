import Link from "next/link";
import { SITE_NAME, SOCIAL_LINKS } from "@/lib/constants";
import SocialLinks from "@/components/contact/SocialLinks";

export default function Footer() {
  return (
    <footer className="bg-hh-dark border-t border-hh-green/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl font-bold text-white uppercase tracking-wider">
              {SITE_NAME}
            </h3>
            <p className="mt-2 text-sm text-hh-gray-text">
              Vintage Honda parts and vehicles. Sourced, stripped, and sold with
              care by a fellow Honda enthusiast.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm font-bold text-hh-green uppercase tracking-wider mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { href: "/inventory", label: "Inventory" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
                { href: "/faq", label: "FAQ" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-hh-gray-text hover:text-hh-green transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading text-sm font-bold text-hh-green uppercase tracking-wider mb-3">
              Find Us
            </h4>
            <SocialLinks compact />
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-hh-gray-light flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-hh-gray-text">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <Link
            href="/admin"
            className="text-xs text-hh-gray-medium hover:text-hh-gray-text transition-colors"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
