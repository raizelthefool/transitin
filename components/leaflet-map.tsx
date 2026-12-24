"use client";

import L, { type LatLngTuple } from "leaflet";
import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  ZoomControl,
  useMap,
} from "react-leaflet";
import Link from "next/link";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { hasHalteCoordinates } from "@/lib/halte";
import type { LeafletMapProps } from "@/lib/map-types";
import { fetchRoadGeometry } from "@/lib/road-routing";

type RoadPathState =
  | { status: "ready"; positions: LatLngTuple[] }
  | { status: "error" };

function getRouteKey(
  corridor: number,
  stops: readonly { id: number; latitude: number; longitude: number }[]
) {
  return JSON.stringify([
    corridor,
    stops.map((stop) => [stop.id, stop.latitude, stop.longitude]),
  ]);
}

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

function createStopIcon(color: string) {
  return L.divIcon({
    className: "leaflet-stop-icon",
    html: `<span aria-hidden="true" style="--stop-color:${color}"><svg viewBox="0 0 24 24"><path d="M3 9h18L12 4 3 9Zm2 1v9m14-9v9M5 13h14M8 19v2m8-2v2"/></svg></span>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -18],
  });
}

const stopIcons = {
  corridorOne: createStopIcon("#3269e8"),
  corridorTwo: createStopIcon("#ed741d"),
  selected: createStopIcon("#07877f"),
};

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
  const [roadPaths, setRoadPaths] = useState<Record<string, RoadPathState>>({});
  const routesRef = useRef(routes);
  const boundsKey = [
    ...routes.flatMap((route) =>
      route.stops
        .filter(hasHalteCoordinates)
        .map((stop) => `${stop.latitude},${stop.longitude}`)
    ),
    ...places.map((place) => `${place.latitude},${place.longitude}`),
    ...buses.map((bus) => `${bus.latitude},${bus.longitude}`),
  ].join(";");
  const routingKey = JSON.stringify(
    routes
      .map((route) => {
        const stops = route.stops.filter(hasHalteCoordinates);
        return stops.length > 1 ? getRouteKey(route.corridor, stops) : null;
      })
      .filter((key): key is string => key !== null)
  );
  const tileEventHandlers = useMemo(
    () => ({
      tileerror: () => setTileError(true),
      tileload: () => setTileError(false),
    }),
    []
  );

  useEffect(() => {
    routesRef.current = routes;
  }, [routes]);

  useEffect(() => {
    const controller = new AbortController();
    const requests = routesRef.current.flatMap((route) => {
      const stops = route.stops.filter(hasHalteCoordinates);
      return stops.length > 1
        ? [{ key: getRouteKey(route.corridor, stops), stops }]
        : [];
    });

    Promise.all(
      requests.map(async ({ key, stops }) => {
        try {
          const positions = await fetchRoadGeometry(stops, controller.signal);
          return { key, state: { status: "ready", positions } as const };
        } catch {
          if (controller.signal.aborted) {
            return null;
          }

          return { key, state: { status: "error" } as const };
        }
      })
    ).then((results) => {
      if (controller.signal.aborted) {
        return;
      }

      setRoadPaths((current) => {
        const next = { ...current };
        for (const result of results) {
          if (result) {
            next[result.key] = result.state;
          }
        }
        return next;
      });
    });

    return () => controller.abort();
  }, [routingKey]);

  const routeStatus = routes.reduce(
    (status, route) => {
      const routeStops = route.stops.filter(hasHalteCoordinates);
      if (routeStops.length < 2) {
        return status;
      }

      const path = roadPaths[getRouteKey(route.corridor, routeStops)];
      if (!path) {
        status.loading = true;
      } else if (path.status === "error") {
        status.error = true;
      }
      return status;
    },
    { loading: false, error: false }
  );
  const mapStatusMessage = [
    tileError ? "Peta gagal dimuat. Periksa koneksi internet Anda." : "",
    routeStatus.error
      ? "Garis jalan gagal dimuat. Halte tetap ditampilkan tanpa garis penghubung."
      : "",
    routeStatus.loading ? "Memuat garis jalan ilustratif..." : "",
  ]
    .filter(Boolean)
    .join(" ");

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
          const routeKey = getRouteKey(route.corridor, routeStops);
          const roadPath = roadPaths[routeKey];

          return (
            <Fragment key={`route-${route.corridor}`}>
              {roadPath?.status === "ready" ? (
                <Polyline
                  color={color}
                  opacity={0.88}
                  positions={roadPath.positions}
                  weight={5}
                />
              ) : null}
              {routeStops.map((stop) => (
                <Marker
                  alt={stop.name}
                  icon={
                    stop.id === route.selectedStopId
                      ? stopIcons.selected
                      : route.corridor === 2
                        ? stopIcons.corridorTwo
                        : stopIcons.corridorOne
                  }
                  key={`stop-${stop.id}`}
                  position={[stop.latitude, stop.longitude]}
                  title={stop.name}
                >
                  <Popup maxWidth={280} minWidth={140}>
                    <div className="stop-popup">
                      <header className="stop-popup-heading">
                        <p>Informasi halte</p>
                        <strong>{stop.name}</strong>
                        <span>Malang, Jawa Timur · Data sampel</span>
                      </header>
                      <section className="stop-popup-section">
                        <strong>Informasi perjalanan</strong>
                        <div className="stop-popup-field">
                          <span>Koridor dan arah</span>
                          <b>K{route.corridor} · {stop.direction}</b>
                        </div>
                        <div className="stop-popup-field">
                          <span>Informasi layanan</span>
                          <b>Belum tersedia</b>
                        </div>
                        <div className="stop-popup-field">
                          <span>Kedatangan bus</span>
                          <b>Belum tersedia</b>
                        </div>
                      </section>
                      {stop.note ? (
                        <p className="stop-popup-note">
                          Lokasi halte perlu diverifikasi.
                        </p>
                      ) : null}
                      <Link
                        className="stop-popup-link"
                        href={`/routes?corridor=${route.corridor}&direction=${encodeURIComponent(stop.direction)}&stop=${encodeURIComponent(stop.name)}`}
                      >
                        Lihat detail halte
                        <span aria-hidden="true">→</span>
                      </Link>
                      <p className="stop-popup-disclaimer">
                        Data halte masih sampel dan belum terverifikasi sebagai
                        informasi resmi.
                      </p>
                    </div>
                  </Popup>
                </Marker>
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
      {mapStatusMessage ? (
        <p className="interactive-map-error" role="status">
          {mapStatusMessage}
        </p>
      ) : null}
    </div>
  );
}
