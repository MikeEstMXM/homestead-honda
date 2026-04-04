import { NextResponse } from "next/server";
import { listVehicles, createVehicle } from "@/lib/vehicles";
import { isAuthenticated } from "@/lib/auth";
import type { VehicleStatus } from "@/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") as VehicleStatus | null;
  const featured = searchParams.get("featured") === "1";

  const vehicles = listVehicles({
    status: status || undefined,
    featured: featured || undefined,
  });

  return NextResponse.json(vehicles);
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await request.json();
    const id = createVehicle(data);
    return NextResponse.json({ id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create vehicle" }, { status: 500 });
  }
}
