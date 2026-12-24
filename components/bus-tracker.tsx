"use client";

import { useState } from "react";
import InteractiveMap from "@/components/interactive-map";
import { hasHalteCoordinates, type Halte } from "@/lib/halte";
import type { DemoBusMarker, MapRoute } from "@/lib/map-types";

interface BusTrackerProps {
  stops: Halte[];
}

const corridorNumbers = [1, 2];

export default function BusTracker({ stops }: BusTrackerProps) {
  const corridorRoutes = corridorNumbers.map((number) => {
    const corridorStops = stops.filter((stop) => stop.corridor === number);
    const directions = [...new Set(corridorStops.map((stop) => stop.direction))];
    const direction =
      directions.find((item) => item.toLocaleLowerCase("id").includes("batu")) ??
      directions[0] ??
      "";
    const routeStops = corridorStops
      .filter((stop) => stop.direction === direction)
      .sort((a, b) => a.stopOrder - b.stopOrder);

    return { number, direction, stops: routeStops, available: corridorStops.length > 0 };
  });
  const initialCorridor =
    corridorRoutes.find((route) => route.available)?.number ?? corridorNumbers[0];
  const [visibleCorridors, setVisibleCorridors] = useState([initialCorridor]);
  const [selectedBusCorridor, setSelectedBusCorridor] = useState<number | null>(
    null
  );

  const visibleRoutes = corridorRoutes.filter(
    (route) => route.available && visibleCorridors.includes(route.number)
  );
  const mapRoutes: MapRoute[] = visibleRoutes.map((route) => ({
    corridor: route.number,
    stops: route.stops,
  }));
  const buses = visibleRoutes.flatMap((route) => {
    const routePoints = route.stops.filter(hasHalteCoordinates);

    if (routePoints.length < 2) {
      return [];
    }

    const segmentIndex = Math.floor((routePoints.length - 2) / 2);
    const segmentStart = routePoints[segmentIndex];
    const segmentEnd = routePoints[segmentIndex + 1];

    return [
      {
        id: `DEMO-C${route.number}-01`,
        corridor: route.number,
        direction: route.direction,
        from: segmentStart.name,
        to: segmentEnd.name,
        latitude:
          segmentStart.latitude +
          (segmentEnd.latitude - segmentStart.latitude) * 0.55,
        longitude:
          segmentStart.longitude +
          (segmentEnd.longitude - segmentStart.longitude) * 0.55,
      },
    ];
  });
  const busMarkers: DemoBusMarker[] = buses;
  const selectedBus = buses.find(
    (bus) => bus.corridor === selectedBusCorridor
  );

  function toggleCorridor(number: number, isVisible: boolean) {
    setVisibleCorridors((current) =>
      isVisible
        ? current.filter((corridor) => corridor !== number)
        : [...current, number]
    );

    if (isVisible && selectedBusCorridor === number) {
      setSelectedBusCorridor(null);
    }
  }

  return (
    <main className="tracker-page">
      <header className="tracker-intro">
        <p className="tracker-eyebrow">Bus tracker</p>
        <h1>Lacak bus Trans Jatim</h1>
        <p>
          Pilih penanda bus untuk melihat ID, koridor, dan arah simulasi. Belum
          ada GPS langsung yang terhubung.
        </p>
      </header>

      <div className="tracker-mode-bar" aria-label="Mode pelacakan">
        <button aria-pressed="true" className="tracker-mode-active" type="button">
          Demo mode
        </button>
        <button className="tracker-mode-disabled" disabled type="button">
          Live GPS
        </button>
        <span>Posisi simulasi · bukan data langsung</span>
      </div>

      <section className="tracker-workspace" aria-label="Peta bus">
        <div className="tracker-map-panel">
          <div className="tracker-map">
            <InteractiveMap
              ariaLabel="Peta interaktif rute, halte sampel, dan bus simulasi"
              buses={busMarkers}
              className="tracker-map-canvas"
              onBusMarkerClick={setSelectedBusCorridor}
              routes={mapRoutes}
            />
            <div className="tracker-map-location">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Malang, Jawa Timur
            </div>
            {visibleRoutes.length === 0 ? (
              <p className="tracker-map-empty">
                Pilih koridor untuk menampilkan rute simulasi.
              </p>
            ) : null}

            <div className="tracker-map-legend">
              <span><i className="tracker-legend-stop" /> Halte sampel</span>
              <span>
                <i className="tracker-legend-bus">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="4" y="5" width="16" height="13" rx="3" />
                    <path d="M7 8h10v5H7z" />
                  </svg>
                </i>
                Bus demo
              </span>
            </div>
            <p className="tracker-map-note">
              Garis jalan dan posisi kendaraan hanya untuk demonstrasi, bukan
              data rute bus resmi.
            </p>
          </div>
        </div>

        <aside className="tracker-side-panel">
          <h2>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 6h5l9 12h-5L5 6Z" />
              <path d="M14 6h5M5 18h5" />
            </svg>
            Koridor
          </h2>
          <p className="tracker-side-hint">Pilih koridor yang ingin ditampilkan.</p>

          <div className="tracker-corridor-options">
            {corridorRoutes.map((route) => {
              const isVisible = visibleCorridors.includes(route.number);

              return (
                <button
                  aria-checked={isVisible}
                  className="tracker-corridor-option"
                  disabled={!route.available}
                  key={route.number}
                  onClick={() => toggleCorridor(route.number, isVisible)}
                  role="switch"
                  type="button"
                >
                  <span className={`route-corridor-badge corridor-${route.number}`}>
                    C{route.number}
                  </span>
                  <span className="tracker-corridor-copy">
                    <strong>Koridor {route.number}</strong>
                    <span>
                      {route.available ? route.direction : "Data belum tersedia"}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`tracker-switch${isVisible ? " is-on" : ""}`}
                  >
                    <span />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="tracker-legend-section">
            <h3>Legenda peta</h3>
            <p><i className="tracker-legend-stop" /> Halte sampel</p>
            <p>
              <i className="tracker-legend-bus">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="4" y="5" width="16" height="13" rx="3" />
                  <path d="M7 8h10v5H7z" />
                </svg>
              </i>
              Bus demo
            </p>
          </div>

          {selectedBus ? (
            <section className="tracker-bus-details" aria-live="polite">
              <h3>DEMO-C{selectedBus.corridor}-01</h3>
              <p>Koridor {selectedBus.corridor} · {selectedBus.direction}</p>
              <dl>
                <dt>Posisi simulasi</dt>
                <dd>
                  Antara {selectedBus.from} dan {selectedBus.to}
                </dd>
              </dl>
            </section>
          ) : (
            <p className="tracker-select-hint">
              Pilih penanda bus di peta untuk melihat detail simulasi.
            </p>
          )}

          <div className="tracker-demo-notice" role="note">
            <strong>Anda melihat data demo</strong>
            <span>
              Rute, halte, dan posisi bus bersifat ilustratif. Tidak ada data
              GPS langsung.
            </span>
          </div>
        </aside>
      </section>
    </main>
  );
}
