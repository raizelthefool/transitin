// Mengisi ulang tabel halte dari CSV (data lama dihapus)
import { readFile } from "node:fs/promises";
import { parse } from "csv-parse/sync";
import pg from "pg";

const db = new pg.Client({ connectionString: process.env.DATABASE_URL });
await db.connect();
await db.query("BEGIN");
await db.query(await readFile("db/schema.sql", "utf8"));
const rows = parse(await readFile("data/halte_koridor1.csv", "utf8"), { columns: true, bom: true });
for (const r of rows) {
  await db.query(
    "INSERT INTO halte (koridor,arah,urutan,nama,latitude,longitude,catatan) VALUES ($1,$2,$3,$4,$5,$6,$7)",
    [r.koridor, r.arah, r.urutan, r.nama_halte, r.latitude || null, r.longitude || null, r.catatan || null]
  );
}
await db.query("COMMIT");
await db.end();
console.log(`${rows.length} halte masuk ke database`);
