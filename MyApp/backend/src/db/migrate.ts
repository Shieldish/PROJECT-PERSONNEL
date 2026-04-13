import fs from "fs";
import path from "path";
import { pool } from "./client";

export async function runMigrations(): Promise<void> {
  const migrationsDir = path.join(__dirname, "migrations");
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const sql = fs.readFileSync(path.join(migrationsDir, file), "utf-8");
    try {
      await pool.query(sql);
    } catch (err) {
      console.error(`Migration failed: ${file}`);
      throw err;
    }
  }
}
