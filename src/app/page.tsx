import HeroSection from "@/components/home/HeroSection";
import FeaturedInventory from "@/components/home/FeaturedInventory";
import Link from "next/link";
import { listVehicles } from "@/lib/vehicles";

export default function Home() {
  const featured = listVehicles({ featured: true });

  return (
    <>
      <HeroSection />

      {featured.length > 0 && <FeaturedInventory vehicles={featured} />}

      {/* Value Props */}
      <section className="bg-hh-dark py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality Parts",
                desc: "Every part is carefully inspected and honestly described. We stand behind what we sell.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                ),
              },
              {
                title: "Fair Prices",
                desc: "Competitive pricing on all parts and vehicles. No games, no surprises.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                ),
              },
              {
                title: "Honda Enthusiast",
                desc: "Run by a fellow Honda lover. We know these cars inside and out.",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                ),
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-hh-green/30 mb-4">
                  <svg
                    className="w-7 h-7 text-hh-green"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {item.icon}
                  </svg>
                </div>
                <h3 className="font-heading text-xl font-bold text-white uppercase">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-hh-gray-text">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="font-heading text-3xl font-bold text-white uppercase tracking-wider">
          Looking for a <span className="text-hh-green neon-text">specific part</span>?
        </h2>
        <p className="mt-4 text-hh-gray-text max-w-2xl mx-auto">
          Don&apos;t see what you need in our inventory? Reach out and let us know what
          you&apos;re looking for. We may have it or can source it for you.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center mt-8 px-8 py-3 bg-hh-green text-black font-bold uppercase tracking-wider rounded transition-all hover:bg-hh-green-dim neon-glow"
        >
          Get In Touch
        </Link>
      </section>
    </>
  );
}
