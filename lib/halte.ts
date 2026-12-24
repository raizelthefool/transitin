export interface Halte {
  id: number;
  corridor: number;
  direction: string;
  stopOrder: number;
  name: string;
  latitude: number | null;
  longitude: number | null;
  note: string | null;
}

export function hasHalteCoordinates(
  stop: Halte
): stop is Halte & { latitude: number; longitude: number } {
  return stop.latitude !== null && stop.longitude !== null;
}
