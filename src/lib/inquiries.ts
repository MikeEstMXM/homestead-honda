import { v4 as uuid } from "uuid";
import { getDb } from "./db";
import type { Inquiry } from "@/types";

export function listInquiries(): Inquiry[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM inquiries ORDER BY created_at DESC")
    .all() as Inquiry[];
}

export function createInquiry(data: {
  name: string;
  email: string;
  message: string;
  vehicle_ref?: string;
}): string {
  const db = getDb();
  const id = uuid();
  db.prepare(
    `INSERT INTO inquiries (id, name, email, message, vehicle_ref)
     VALUES (@id, @name, @email, @message, @vehicle_ref)`
  ).run({
    id,
    name: data.name,
    email: data.email,
    message: data.message,
    vehicle_ref: data.vehicle_ref || null,
  });
  return id;
}

export function markInquiryRead(id: string): boolean {
  const db = getDb();
  const result = db
    .prepare("UPDATE inquiries SET read = 1 WHERE id = ?")
    .run(id);
  return result.changes > 0;
}

export function deleteInquiry(id: string): boolean {
  const db = getDb();
  const result = db.prepare("DELETE FROM inquiries WHERE id = ?").run(id);
  return result.changes > 0;
}

export function getUnreadCount(): number {
  const db = getDb();
  return (
    db.prepare("SELECT COUNT(*) as count FROM inquiries WHERE read = 0").get() as {
      count: number;
    }
  ).count;
}
