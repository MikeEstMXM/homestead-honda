"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ImageUploader from "./ImageUploader";
import type { VehicleWithImages } from "@/types";

interface VehicleFormProps {
  vehicle?: VehicleWithImages;
}

export default function VehicleForm({ vehicle }: VehicleFormProps) {
  const router = useRouter();
  const isEditing = !!vehicle;

  const [form, setForm] = useState({
    year: vehicle?.year || new Date().getFullYear(),
    make: vehicle?.make || "Honda",
    model: vehicle?.model || "",
    trim: vehicle?.trim || "",
    chassis_code: vehicle?.chassis_code || "",
    status: vehicle?.status || "parting_out",
    description: vehicle?.description || "",
    parts_list: vehicle?.parts_list || "",
    featured: vehicle?.featured === 1,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const url = isEditing ? `/api/vehicles/${vehicle.id}` : "/api/vehicles";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to save");

      const data = await res.json();
      const vehicleId = isEditing ? vehicle.id : data.id;

      // Upload new images if any are queued
      const fileInput = document.getElementById("image-files") as HTMLInputElement;
      if (fileInput?.files?.length) {
        const formData = new FormData();
        for (const file of fileInput.files) {
          formData.append("files", file);
        }
        await fetch(`/api/vehicles/${vehicleId}/images`, {
          method: "POST",
          body: formData,
        });
      }

      router.push("/admin/inventory");
      router.refresh();
    } catch {
      setError("Failed to save vehicle. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold text-white mb-1">Year *</label>
          <input
            type="number"
            required
            min={1970}
            max={2010}
            value={form.year}
            onChange={(e) => setForm({ ...form, year: parseInt(e.target.value) })}
            className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-white mb-1">Make</label>
          <input
            type="text"
            value={form.make}
            onChange={(e) => setForm({ ...form, make: e.target.value })}
            className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-white mb-1">Model *</label>
          <input
            type="text"
            required
            value={form.model}
            onChange={(e) => setForm({ ...form, model: e.target.value })}
            className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white placeholder-hh-gray-medium focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors"
            placeholder="e.g. Accord, Civic, Prelude"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-white mb-1">Trim</label>
          <input
            type="text"
            value={form.trim}
            onChange={(e) => setForm({ ...form, trim: e.target.value })}
            className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white placeholder-hh-gray-medium focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors"
            placeholder="e.g. EX, Si, LX"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-white mb-1">Chassis Code</label>
          <input
            type="text"
            value={form.chassis_code}
            onChange={(e) => setForm({ ...form, chassis_code: e.target.value })}
            className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white placeholder-hh-gray-medium focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors"
            placeholder="e.g. CB9, EF, DA"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-white mb-1">Status *</label>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value as "parting_out" | "for_sale" | "sold" })}
            className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors"
          >
            <option value="parting_out">Parting Out</option>
            <option value="for_sale">For Sale</option>
            <option value="sold">Sold</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-white mb-1">Description</label>
        <textarea
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white placeholder-hh-gray-medium focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors resize-none"
          placeholder="Describe the vehicle..."
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-white mb-1">
          Available Parts <span className="text-hh-gray-text font-normal">(one per line)</span>
        </label>
        <textarea
          rows={6}
          value={form.parts_list}
          onChange={(e) => setForm({ ...form, parts_list: e.target.value })}
          className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white placeholder-hh-gray-medium focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors resize-none font-mono text-sm"
          placeholder={"Front bumper\nHeadlights (pair)\nEngine (F22A)\nTransmission (auto)"}
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="featured"
          checked={form.featured}
          onChange={(e) => setForm({ ...form, featured: e.target.checked })}
          className="w-4 h-4 accent-hh-green bg-hh-gray border-hh-gray-light rounded"
        />
        <label htmlFor="featured" className="text-sm font-semibold text-white">
          Featured on homepage
        </label>
      </div>

      <ImageUploader existingImages={vehicle?.images || []} vehicleId={vehicle?.id} />

      {error && <p className="text-sm text-hh-red">{error}</p>}

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={saving}
          className="px-8 py-2.5 bg-hh-green text-black font-bold uppercase tracking-wider rounded transition-all hover:bg-hh-green-dim disabled:opacity-50"
        >
          {saving ? "Saving..." : isEditing ? "Update Vehicle" : "Add Vehicle"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-8 py-2.5 border border-hh-gray-light text-hh-gray-text font-bold uppercase tracking-wider rounded transition-all hover:border-hh-green/50 hover:text-white"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
