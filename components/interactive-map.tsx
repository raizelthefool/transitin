"use client";

import dynamic from "next/dynamic";
import type { LeafletMapProps } from "@/lib/map-types";

const LeafletMap = dynamic(() => import("@/components/leaflet-map"), {
  ssr: false,
  loading: () => (
    <div className="interactive-map-loading" role="status">
      Memuat peta...
    </div>
  ),
});

export default function InteractiveMap(props: LeafletMapProps) {
  return <LeafletMap {...props} />;
}
