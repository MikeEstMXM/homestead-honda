import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Homestead Hondas LLC and our passion for vintage Honda vehicles.",
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading text-4xl font-bold text-white uppercase tracking-wider mb-8">
        About <span className="text-hh-green">Homestead Hondas</span>
      </h1>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="md:w-1/3 flex-shrink-0">
          <Image
            src="/images/brand/logo-full.png"
            alt="Homestead Hondas LLC"
            width={400}
            height={300}
            className="w-full rounded-lg"
          />
        </div>

        <div className="md:w-2/3 space-y-4 text-hh-gray-text">
          <p>
            Homestead Hondas LLC was born from a lifelong passion for vintage Honda
            vehicles. What started as a hobby of collecting and working on classic
            Hondas grew into a full-fledged business dedicated to preserving and
            parting out these iconic cars.
          </p>
          <p>
            We specialize in 1980s and 1990s Hondas — the golden era of Honda
            engineering. From the legendary Civic and CRX to the refined Accord and
            Prelude, and the sporty Integra, we know these platforms inside and out.
          </p>
          <p>
            Our process is simple: we source vintage Hondas, carefully evaluate each
            one, and either restore it for resale or methodically strip it to provide
            quality parts to fellow enthusiasts. Every part is inspected and honestly
            described so you know exactly what you&apos;re getting.
          </p>
          <p>
            Whether you&apos;re restoring a classic, keeping a daily driver on the
            road, or building a project car, we&apos;re here to help you find the
            parts you need.
          </p>
        </div>
      </div>

      {/* What We Do */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          {
            title: "Parts Sales",
            desc: "We strip vintage Hondas and sell quality OEM parts. If we have the car, we likely have the part you need.",
          },
          {
            title: "Vehicle Sales",
            desc: "When we source a Honda in solid condition, we clean it up and offer it for sale to enthusiasts looking for a complete car.",
          },
          {
            title: "Part Requests",
            desc: "Don't see what you need? Contact us with your request. We may have it in stock or can keep an eye out for it.",
          },
          {
            title: "Honda Knowledge",
            desc: "Not sure what fits your car? We can help you identify the right parts for your specific model, trim, and chassis code.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="p-6 bg-hh-gray border border-hh-gray-light rounded-lg"
          >
            <h3 className="font-heading text-lg font-bold text-white uppercase">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-hh-gray-text">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-3 bg-hh-green text-black font-bold uppercase tracking-wider rounded transition-all hover:bg-hh-green-dim neon-glow"
        >
          Get In Touch
        </Link>
      </div>
    </div>
  );
}
