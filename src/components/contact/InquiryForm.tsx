"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function InquiryForm() {
  const searchParams = useSearchParams();
  const vehicleRef = searchParams.get("vehicle") || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    vehicle_ref: vehicleRef,
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to send");
      setStatus("sent");
      setForm({ name: "", email: "", message: "", vehicle_ref: "" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="p-8 bg-hh-gray border border-hh-green/30 rounded-lg text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-hh-green mb-4">
          <svg className="w-6 h-6 text-hh-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading text-xl font-bold text-white uppercase">Message Sent!</h3>
        <p className="mt-2 text-sm text-hh-gray-text">
          We&apos;ll get back to you as soon as possible.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm text-hh-green hover:text-hh-green-dim transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-white mb-1">
          Name *
        </label>
        <input
          id="name"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white placeholder-hh-gray-medium focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-white mb-1">
          Email *
        </label>
        <input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white placeholder-hh-gray-medium focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors"
          placeholder="your@email.com"
        />
      </div>

      <div>
        <label htmlFor="vehicle_ref" className="block text-sm font-semibold text-white mb-1">
          Vehicle / Part Reference
        </label>
        <input
          id="vehicle_ref"
          type="text"
          value={form.vehicle_ref}
          onChange={(e) => setForm({ ...form, vehicle_ref: e.target.value })}
          className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white placeholder-hh-gray-medium focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors"
          placeholder="e.g. 1991 Accord EX, CB9 headlights"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-white mb-1">
          Message *
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white placeholder-hh-gray-medium focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors resize-none"
          placeholder="Tell us what you're looking for..."
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-hh-red">
          Something went wrong. Please try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full px-8 py-3 bg-hh-green text-black font-bold uppercase tracking-wider rounded transition-all hover:bg-hh-green-dim neon-glow disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
