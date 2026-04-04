import Image from "next/image";
import Link from "next/link";
import { SITE_TAGLINE } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative bg-hh-black overflow-hidden scanline-overlay">
      <div className="absolute inset-0 bg-gradient-to-b from-hh-green/5 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          <div className="flex-1 text-center lg:text-left">
            <Image
              src="/images/brand/logo-full.png"
              alt="Homestead Hondas LLC"
              width={600}
              height={300}
              className="mx-auto lg:mx-0 w-full max-w-lg"
              priority
            />
            <p className="mt-6 text-xl sm:text-2xl text-hh-gray-text font-heading uppercase tracking-widest">
              {SITE_TAGLINE}
            </p>
            <p className="mt-4 text-hh-gray-text max-w-xl mx-auto lg:mx-0">
              Sourcing, parting out, and selling classic Hondas from the golden
              era. Civic, Accord, Prelude, Integra, CRX, and more.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/inventory"
                className="inline-flex items-center justify-center px-8 py-3 bg-hh-green text-black font-bold uppercase tracking-wider rounded transition-all hover:bg-hh-green-dim neon-glow"
              >
                Browse Inventory
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 border border-hh-green text-hh-green font-bold uppercase tracking-wider rounded transition-all hover:bg-hh-green/10"
              >
                Contact Us
              </Link>
            </div>
          </div>
          <div className="flex-shrink-0">
            <Image
              src="/images/brand/logo-car.png"
              alt="Honda CB9 Wagon"
              width={500}
              height={350}
              className="w-full max-w-md drop-shadow-[0_0_30px_rgba(0,255,0,0.15)]"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
