"use client";

import L, { type LatLngTuple } from "leaflet";
import {
  CircleMarker,
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  ZoomControl,
  useMap,
} from "react-leaflet";
import Link from "next/link";
import { Fragment, useEffect, useMemo, useState } from "react";
import { hasHalteCoordinates } from "@/lib/halte";
import type { LeafletMapProps } from "@/lib/map-types";

const defaultCenter: LatLngTuple = [-7.9666, 112.6326];
const tileAttribution =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const placeIcon = L.divIcon({
  className: "leaflet-place-icon",
  html: '<span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg></span>',
  iconSize: [34, 40],
  iconAnchor: [17, 38],
  popupAnchor: [0, -34],
});

const busIcon = L.divIcon({
  className: "leaflet-bus-icon",
  html: '<span aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="13" rx="3"/><path d="M7 8h10v5H7zM8 18v2M16 18v2M8 15h.01M16 15h.01"/></svg></span>',
  iconSize: [38, 38],
  iconAnchor: [19, 19],
});

function FitMapBounds({ boundsKey }: { boundsKey: string }) {
  const map = useMap();

  useEffect(() => {
    if (!boundsKey) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      map.invalidateSize({ pan: false });
      const locations = boundsKey.split(";").map((value) => {
        const [latitude, longitude] = value.split(",").map(Number);
        return L.latLng(latitude, longitude);
      });

      if (locations.length === 1) {
        map.setView(locations[0], 15);
        return;
      }

      map.fitBounds(L.latLngBounds(locations), {
        padding: [36, 36],
        maxZoom: 14,
      });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [boundsKey, map]);

  return null;
}

export default function LeafletMap({
  className,
  ariaLabel,
  routes = [],
  places = [],
  buses = [],
  onBusMarkerClick,
}: LeafletMapProps) {
  const [tileError, setTileError] = useState(false);
  const boundsKey = [
    ...routes.flatMap((route) =>
      route.stops
        .filter(hasHalteCoordinates)
        .map((stop) => `${stop.latitude},${stop.longitude}`)
    ),
    ...places.map((place) => `${place.latitude},${place.longitude}`),
    ...buses.map((bus) => `${bus.latitude},${bus.longitude}`),
  ].join(";");
  const tileEventHandlers = useMemo(
    () => ({
      tileerror: () => setTileError(true),
      tileload: () => setTileError(false),
    }),
    []
  );

  return (
    <div
      aria-label={ariaLabel}
      className={`interactive-map-shell ${className}`}
      role="region"
    >
      <MapContainer
        className="interactive-leaflet-map"
        center={defaultCenter}
        scrollWheelZoom
        zoomControl={false}
        zoom={12}
      >
        <ZoomControl position="topright" />
        <TileLayer
          attribution={tileAttribution}
          eventHandlers={tileEventHandlers}
          maxZoom={19}
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitMapBounds boundsKey={boundsKey} />

        {routes.map((route) => {
          const routeStops = route.stops.filter(hasHalteCoordinates);
          const color = route.corridor === 2 ? "#ed741d" : "#3269e8";

          return (
            <Fragment key={`route-${route.corridor}`}>
              {routeStops.length > 1 ? (
                <Polyline
                  color={color}
                  opacity={0.88}
                  positions={routeStops.map(
                    (stop) => [stop.latitude, stop.longitude] as LatLngTuple
                  )}
                  weight={5}
                />
              ) : null}
              {routeStops.map((stop) => (
                <CircleMarker
                  center={[stop.latitude, stop.longitude]}
                  color={color}
                  fillColor={
                    stop.id === route.selectedStopId ? "#07877f" : "#ffffff"
                  }
                  fillOpacity={1}
                  key={`stop-${stop.id}`}
                  radius={stop.id === route.selectedStopId ? 7 : 4}
                  weight={2}
                >
                  <Popup>
                    <strong>{stop.name}</strong>
                    {stop.note ? <p>Lokasi halte perlu diverifikasi.</p> : null}
                  </Popup>
                </CircleMarker>
              ))}
            </Fragment>
          );
        })}

        {places.map((place) => (
          <Marker
            alt={place.name}
            icon={placeIcon}
            key={`place-${place.slug}`}
            position={[place.latitude, place.longitude]}
            title={place.name}
          >
            <Popup>
              <strong>{place.name}</strong>
              <br />
              <Link href={`/explore/${place.slug}`}>Lihat detail</Link>
            </Popup>
          </Marker>
        ))}

        {buses.map((bus) => (
          <Marker
            alt={`Bus demo Koridor ${bus.corridor}`}
            eventHandlers={
              onBusMarkerClick
                ? { click: () => onBusMarkerClick(bus.corridor) }
                : undefined
            }
            icon={busIcon}
            key={`bus-${bus.id}`}
            position={[bus.latitude, bus.longitude]}
            title={`${bus.id}, Koridor ${bus.corridor}, ${bus.direction}`}
            zIndexOffset={1000}
          >
            <Popup>
              <strong>{bus.id}</strong>
              <br />
              Koridor {bus.corridor} · {bus.direction}
              <br />
              Posisi simulasi antara {bus.from} dan {bus.to}.
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      {tileError ? (
        <p className="interactive-map-error" role="status">
          Peta gagal dimuat. Periksa koneksi internet Anda.
        </p>
      ) : null}
    </div>
  );
}
