export type VehicleStatus = "parting_out" | "for_sale" | "sold";

export interface Vehicle {
  id: string;
  year: number;
  make: string;
  model: string;
  trim: string | null;
  chassis_code: string | null;
  status: VehicleStatus;
  description: string | null;
  parts_list: string | null;
  featured: number;
  created_at: string;
  updated_at: string;
}

export interface VehicleWithImages extends Vehicle {
  images: VehicleImage[];
}

export interface VehicleImage {
  id: string;
  vehicle_id: string;
  filename: string;
  alt_text: string | null;
  sort_order: number;
  is_primary: number;
  created_at: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  vehicle_ref: string | null;
  created_at: string;
  read: number;
}
