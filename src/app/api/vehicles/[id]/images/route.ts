import { NextResponse } from "next/server";
import { addVehicleImage } from "@/lib/vehicles";
import { isAuthenticated } from "@/lib/auth";
import { v4 as uuid } from "uuid";
import fs from "fs";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "images", "uploads");
const MAX_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: vehicleId } = await params;

  try {
    const formData = await request.formData();
    const files = formData.getAll("files") as File[];

    if (files.length === 0) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    // Ensure upload directory exists
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });

    const uploaded = [];

    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        continue;
      }
      if (file.size > MAX_SIZE) {
        continue;
      }

      const ext = file.name.split(".").pop() || "jpg";
      const filename = `${vehicleId}-${uuid()}.${ext}`;
      const buffer = Buffer.from(await file.arrayBuffer());

      fs.writeFileSync(path.join(UPLOAD_DIR, filename), buffer);

      const imageId = addVehicleImage({
        vehicle_id: vehicleId,
        filename,
        is_primary: uploaded.length === 0,
        sort_order: uploaded.length,
      });

      uploaded.push({ id: imageId, filename });
    }

    return NextResponse.json({ images: uploaded }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
