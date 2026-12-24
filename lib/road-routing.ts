import type { LatLngTuple } from "leaflet";
import type { Halte } from "@/lib/halte";

interface RoutableHalte extends Halte {
  latitude: number;
  longitude: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isCoordinate(value: unknown): value is [number, number] {
  return (
    Array.isArray(value) &&
    value.length === 2 &&
    typeof value[0] === "number" &&
    Number.isFinite(value[0]) &&
    value[0] >= -180 &&
    value[0] <= 180 &&
    typeof value[1] === "number" &&
    Number.isFinite(value[1]) &&
    value[1] >= -90 &&
    value[1] <= 90
  );
}

export async function fetchRoadGeometry(
  stops: readonly RoutableHalte[],
  signal: AbortSignal
): Promise<LatLngTuple[]> {
  if (stops.length < 2) {
    throw new Error("At least two stops are needed to route a path.");
  }

  const coordinates = stops
    .map((stop) => `${stop.longitude},${stop.latitude}`)
    .join(";");
  const response = await fetch(
    `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&steps=false`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(`Road routing request failed with status ${response.status}.`);
  }

  const payload: unknown = await response.json();

  if (!isRecord(payload)) {
    throw new Error("Road routing returned an invalid response.");
  }

  if (payload.code !== "Ok") {
    throw new Error(
      typeof payload.message === "string"
        ? payload.message
        : "Road routing could not find a path."
    );
  }

  const routes = payload.routes;
  const firstRoute = Array.isArray(routes) ? routes[0] : undefined;
  const geometry =
    isRecord(firstRoute) && isRecord(firstRoute.geometry)
      ? firstRoute.geometry
      : undefined;
  const routeCoordinates =
    geometry?.type === "LineString" ? geometry.coordinates : undefined;

  if (
    !Array.isArray(routeCoordinates) ||
    routeCoordinates.length < 2 ||
    !routeCoordinates.every(isCoordinate)
  ) {
    throw new Error("Road routing returned invalid path coordinates.");
  }

  return routeCoordinates.map(
    ([longitude, latitude]) => [latitude, longitude] as LatLngTuple
  );
}
