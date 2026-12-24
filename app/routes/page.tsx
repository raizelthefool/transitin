import RouteExplorer from "@/components/route-explorer";
import type { Halte } from "@/lib/halte";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function RoutesPage({
  searchParams,
}: PageProps<"/routes">) {
  const params = await searchParams;
  const getParam = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] : value;
  const corridorParam = Number(getParam(params.corridor));
  const initialCorridor =
    Number.isInteger(corridorParam) && corridorParam > 0
      ? corridorParam
      : undefined;
  const initialDirection = getParam(params.direction);
  const initialStop = getParam(params.stop);
  const routeStateKey = JSON.stringify([
    initialCorridor ?? null,
    initialDirection ?? "",
    initialStop ?? "",
  ]);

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

  return (
    <RouteExplorer
      key={routeStateKey}
      initialCorridor={initialCorridor}
      initialDirection={initialDirection}
      initialStop={initialStop}
      stops={rows}
    />
  );
}
