import { Database } from "bun:sqlite";

export const db = new Database("pixmos.db");

db.exec(`
CREATE TABLE IF NOT EXISTS photo (
  id TEXT PRIMARY KEY,
  path TEXT UNIQUE NOT NULL,
  width INTEGER,
  height INTEGER,
  taken_at INTEGER,
  rating INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL
);
`);
