import type { Halte } from "@/lib/halte";
import type { Place } from "@/lib/places";

export interface MapRoute {
  corridor: number;
  stops: readonly Halte[];
  selectedStopId?: number | null;
}

export interface DemoBusMarker {
  id: string;
  corridor: number;
  direction: string;
  latitude: number;
  longitude: number;
  from: string;
  to: string;
}

export interface LeafletMapProps {
  className: string;
  ariaLabel: string;
  routes?: readonly MapRoute[];
  places?: readonly Place[];
  buses?: readonly DemoBusMarker[];
  onBusMarkerClick?: (corridor: number) => void;
}
