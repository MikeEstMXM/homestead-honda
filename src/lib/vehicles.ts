import { v4 as uuid } from "uuid";
import { getDb } from "./db";
import type { Vehicle, VehicleWithImages, VehicleImage, VehicleStatus } from "@/types";

export function listVehicles(opts?: {
  status?: VehicleStatus;
  featured?: boolean;
}): VehicleWithImages[] {
  const db = getDb();
  let query = "SELECT * FROM vehicles WHERE 1=1";
  const params: Record<string, unknown> = {};

  if (opts?.status) {
    query += " AND status = @status";
    params.status = opts.status;
  }
  if (opts?.featured) {
    query += " AND featured = 1";
  }

  query += " ORDER BY created_at DESC";

  const vehicles = db.prepare(query).all(params) as Vehicle[];

  return vehicles.map((v) => ({
    ...v,
    images: getVehicleImages(v.id),
  }));
}

export function getVehicle(id: string): VehicleWithImages | null {
  const db = getDb();
  const vehicle = db
    .prepare("SELECT * FROM vehicles WHERE id = ?")
    .get(id) as Vehicle | undefined;
  if (!vehicle) return null;
  return {
    ...vehicle,
    images: getVehicleImages(vehicle.id),
  };
}

export function getVehicleImages(vehicleId: string): VehicleImage[] {
  const db = getDb();
  return db
    .prepare(
      "SELECT * FROM vehicle_images WHERE vehicle_id = ? ORDER BY sort_order ASC"
    )
    .all(vehicleId) as VehicleImage[];
}

export function createVehicle(data: {
  year: number;
  make?: string;
  model: string;
  trim?: string;
  chassis_code?: string;
  status: VehicleStatus;
  description?: string;
  parts_list?: string;
  featured?: boolean;
}): string {
  const db = getDb();
  const id = uuid();
  db.prepare(
    `INSERT INTO vehicles (id, year, make, model, trim, chassis_code, status, description, parts_list, featured)
     VALUES (@id, @year, @make, @model, @trim, @chassis_code, @status, @description, @parts_list, @featured)`
  ).run({
    id,
    year: data.year,
    make: data.make || "Honda",
    model: data.model,
    trim: data.trim || null,
    chassis_code: data.chassis_code || null,
    status: data.status,
    description: data.description || null,
    parts_list: data.parts_list || null,
    featured: data.featured ? 1 : 0,
  });
  return id;
}

export function updateVehicle(
  id: string,
  data: {
    year?: number;
    make?: string;
    model?: string;
    trim?: string;
    chassis_code?: string;
    status?: VehicleStatus;
    description?: string;
    parts_list?: string;
    featured?: boolean;
  }
): boolean {
  const db = getDb();
  const fields: string[] = [];
  const params: Record<string, unknown> = { id };

  if (data.year !== undefined) {
    fields.push("year = @year");
    params.year = data.year;
  }
  if (data.make !== undefined) {
    fields.push("make = @make");
    params.make = data.make;
  }
  if (data.model !== undefined) {
    fields.push("model = @model");
    params.model = data.model;
  }
  if (data.trim !== undefined) {
    fields.push("trim = @trim");
    params.trim = data.trim;
  }
  if (data.chassis_code !== undefined) {
    fields.push("chassis_code = @chassis_code");
    params.chassis_code = data.chassis_code;
  }
  if (data.status !== undefined) {
    fields.push("status = @status");
    params.status = data.status;
  }
  if (data.description !== undefined) {
    fields.push("description = @description");
    params.description = data.description;
  }
  if (data.parts_list !== undefined) {
    fields.push("parts_list = @parts_list");
    params.parts_list = data.parts_list;
  }
  if (data.featured !== undefined) {
    fields.push("featured = @featured");
    params.featured = data.featured ? 1 : 0;
  }

  if (fields.length === 0) return false;

  fields.push("updated_at = datetime('now')");

  const result = db
    .prepare(`UPDATE vehicles SET ${fields.join(", ")} WHERE id = @id`)
    .run(params);
  return result.changes > 0;
}

export function deleteVehicle(id: string): boolean {
  const db = getDb();
  const result = db.prepare("DELETE FROM vehicles WHERE id = ?").run(id);
  return result.changes > 0;
}

export function addVehicleImage(data: {
  vehicle_id: string;
  filename: string;
  alt_text?: string;
  sort_order?: number;
  is_primary?: boolean;
}): string {
  const db = getDb();
  const id = uuid();
  db.prepare(
    `INSERT INTO vehicle_images (id, vehicle_id, filename, alt_text, sort_order, is_primary)
     VALUES (@id, @vehicle_id, @filename, @alt_text, @sort_order, @is_primary)`
  ).run({
    id,
    vehicle_id: data.vehicle_id,
    filename: data.filename,
    alt_text: data.alt_text || null,
    sort_order: data.sort_order || 0,
    is_primary: data.is_primary ? 1 : 0,
  });
  return id;
}

export function deleteVehicleImage(id: string): VehicleImage | null {
  const db = getDb();
  const image = db
    .prepare("SELECT * FROM vehicle_images WHERE id = ?")
    .get(id) as VehicleImage | undefined;
  if (!image) return null;
  db.prepare("DELETE FROM vehicle_images WHERE id = ?").run(id);
  return image;
}

export function getVehicleCount(): { total: number; for_sale: number; parting_out: number } {
  const db = getDb();
  const total = (db.prepare("SELECT COUNT(*) as count FROM vehicles").get() as { count: number }).count;
  const for_sale = (db.prepare("SELECT COUNT(*) as count FROM vehicles WHERE status = 'for_sale'").get() as { count: number }).count;
  const parting_out = (db.prepare("SELECT COUNT(*) as count FROM vehicles WHERE status = 'parting_out'").get() as { count: number }).count;
  return { total, for_sale, parting_out };
}
