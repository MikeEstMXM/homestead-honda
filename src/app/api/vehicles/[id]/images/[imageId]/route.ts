import { NextResponse } from "next/server";
import { deleteVehicleImage } from "@/lib/vehicles";
import { isAuthenticated } from "@/lib/auth";
import fs from "fs";
import path from "path";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string; imageId: string }> }
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { imageId } = await params;
  const image = deleteVehicleImage(imageId);

  if (!image) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  // Delete file from disk
  const filePath = path.join(process.cwd(), "public", "images", "uploads", image.filename);
  try {
    fs.unlinkSync(filePath);
  } catch {
    // File may not exist
  }

  return NextResponse.json({ success: true });
}
