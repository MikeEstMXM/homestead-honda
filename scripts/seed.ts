/**
 * Seed script to populate the database with sample vehicles.
 * Run with: npx tsx scripts/seed.ts
 */

import Database from "better-sqlite3";
import { v4 as uuid } from "uuid";
import path from "path";
import fs from "fs";

const DB_PATH = path.join(process.cwd(), "data", "inventory.db");

// Ensure data directory exists
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS vehicles (
    id            TEXT PRIMARY KEY,
    year          INTEGER NOT NULL,
    make          TEXT NOT NULL DEFAULT 'Honda',
    model         TEXT NOT NULL,
    trim          TEXT,
    chassis_code  TEXT,
    status        TEXT NOT NULL CHECK(status IN ('parting_out','for_sale','sold')),
    description   TEXT,
    parts_list    TEXT,
    featured      INTEGER NOT NULL DEFAULT 0,
    created_at    TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS vehicle_images (
    id          TEXT PRIMARY KEY,
    vehicle_id  TEXT NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    filename    TEXT NOT NULL,
    alt_text    TEXT,
    sort_order  INTEGER NOT NULL DEFAULT 0,
    is_primary  INTEGER NOT NULL DEFAULT 0,
    created_at  TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS inquiries (
    id          TEXT PRIMARY KEY,
    name        TEXT NOT NULL,
    email       TEXT NOT NULL,
    message     TEXT NOT NULL,
    vehicle_ref TEXT,
    created_at  TEXT NOT NULL DEFAULT (datetime('now')),
    read        INTEGER NOT NULL DEFAULT 0
  );
`);

const vehicles = [
  {
    year: 1991,
    make: "Honda",
    model: "Accord",
    trim: "EX Wagon",
    chassis_code: "CB9",
    status: "parting_out",
    description:
      "1991 Honda Accord EX Wagon (CB9) in green. This wagon has been a reliable runner but is now being parted out. Interior is in decent shape, exterior has typical age-related wear. F22A engine runs well. All parts available.",
    parts_list:
      "F22A Engine\nAutomatic Transmission\nFront Bumper\nRear Bumper\nHeadlights (pair)\nTaillights (pair)\nFront Seats (pair)\nRear Bench Seat\nDashboard\nSteering Wheel\nDoor Panels\nWagon Tailgate\nRoof Rack\nAlloy Wheels (set of 4)",
    featured: 1,
  },
  {
    year: 1989,
    make: "Honda",
    model: "CRX",
    trim: "Si",
    chassis_code: "EF8",
    status: "for_sale",
    description:
      "1989 Honda CRX Si in excellent condition. This is a clean, mostly original example. D16A6 engine runs strong, 5-speed manual transmission shifts smooth. Recent timing belt, water pump, and valve adjustment. This one is too clean to part out — looking for a good home.",
    parts_list: null,
    featured: 1,
  },
  {
    year: 1993,
    make: "Honda",
    model: "Prelude",
    trim: "VTEC",
    chassis_code: "BB1",
    status: "parting_out",
    description:
      "1993 Honda Prelude VTEC (BB1). H22A engine with VTEC. Being parted out due to rust on the chassis. Engine and drivetrain are solid. Many rare Prelude-specific parts available.",
    parts_list:
      "H22A VTEC Engine\n5-Speed Manual Transmission\nECU\nWiring Harness\nFront Calipers\nRear Calipers\nSuspension (complete)\nExhaust System\nIntake Manifold\nAlternator\nStarter Motor\nA/C Compressor\nPower Steering Pump\nHeadlights\nFront Lip",
    featured: 1,
  },
  {
    year: 1990,
    make: "Honda",
    model: "Civic",
    trim: "Hatchback",
    chassis_code: "EF",
    status: "parting_out",
    description:
      "1990 Honda Civic Hatchback (EF). D15B2 engine. Being stripped for parts. Good interior pieces, glass, and trim available.",
    parts_list:
      "D15B2 Engine\nManual Transmission\nFront Bumper\nHatch Glass\nDoor Glass (L/R)\nInterior Trim Pieces\nGauge Cluster\nSide Mirrors",
    featured: 0,
  },
  {
    year: 1992,
    make: "Honda",
    model: "Integra",
    trim: "GS-R",
    chassis_code: "DA",
    status: "sold",
    description:
      "1992 Honda Integra GS-R (DA). Sold as a complete vehicle to a fellow enthusiast. B17A1 engine with matching 5-speed.",
    parts_list: null,
    featured: 0,
  },
];

const insert = db.prepare(`
  INSERT INTO vehicles (id, year, make, model, trim, chassis_code, status, description, parts_list, featured)
  VALUES (@id, @year, @make, @model, @trim, @chassis_code, @status, @description, @parts_list, @featured)
`);

for (const v of vehicles) {
  insert.run({
    id: uuid(),
    ...v,
    trim: v.trim || null,
    chassis_code: v.chassis_code || null,
    description: v.description || null,
    parts_list: v.parts_list || null,
  });
}

console.log(`Seeded ${vehicles.length} vehicles into the database.`);

// Add a sample inquiry
db.prepare(`
  INSERT INTO inquiries (id, name, email, message, vehicle_ref)
  VALUES (@id, @name, @email, @message, @vehicle_ref)
`).run({
  id: uuid(),
  name: "John Doe",
  email: "john@example.com",
  message:
    "Hey, I'm looking for a set of headlights for my 1991 Accord wagon. Do you have any in stock? Also interested in the roof rack if it's still available. Thanks!",
  vehicle_ref: "1991 Accord CB9",
});

console.log("Seeded 1 sample inquiry.");
console.log("Done!");

db.close();
