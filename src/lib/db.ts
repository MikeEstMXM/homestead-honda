import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "inventory.db");

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    initSchema(db);
  }
  return db;
}

function initSchema(db: Database.Database) {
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
}
