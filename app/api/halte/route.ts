import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const { rows } = await db.query("SELECT * FROM halte ORDER BY koridor, arah, urutan");
  return Response.json(rows);
}
