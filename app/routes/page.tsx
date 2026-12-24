import RouteExplorer from "@/components/route-explorer";
import type { Halte } from "@/lib/halte";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function RoutesPage() {
  const { rows } = await db.query<Halte>(
    `SELECT
      id,
      koridor AS corridor,
      arah AS direction,
      urutan AS "stopOrder",
      nama AS name,
      latitude,
      longitude,
      catatan AS note
    FROM halte
    ORDER BY koridor, arah, urutan`
  );

  return <RouteExplorer stops={rows} />;
}
