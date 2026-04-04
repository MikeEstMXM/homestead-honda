import { NextResponse } from "next/server";
import { listInquiries, createInquiry } from "@/lib/inquiries";
import { isAuthenticated } from "@/lib/auth";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const inquiries = listInquiries();
  return NextResponse.json(inquiries);
}

export async function POST(request: Request) {
  try {
    const { name, email, message, vehicle_ref } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    const id = createInquiry({ name, email, message, vehicle_ref });
    return NextResponse.json({ id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
