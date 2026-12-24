"use client";

import { useState } from "react";
import InteractiveMap from "@/components/interactive-map";
import { hasHalteCoordinates, type Halte } from "@/lib/halte";

interface RouteExplorerProps {
  stops: Halte[];
  initialCorridor?: number;
  initialDirection?: string;
  initialStop?: string;
}

const corridorNumbers = [1, 2];

function RouteMap({
  stops,
  selectedStopId,
}: {
  stops: Halte[];
  selectedStopId: number | null;
}) {
  const routes =
    stops.length > 0
      ? [{ corridor: stops[0].corridor, stops, selectedStopId }]
      : [];
  const hasCoordinates = stops.some(hasHalteCoordinates);

  return (
    <div className="route-map">
      <InteractiveMap
        ariaLabel="Peta interaktif urutan halte pada koridor terpilih"
        className="route-map-canvas"
        routes={routes}
      />
      <div className="route-map-location">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        Malang, Jawa Timur
      </div>
      {!hasCoordinates ? (
        <p className="route-map-empty">Koordinat halte belum tersedia.</p>
      ) : null}
      <p className="route-map-note">
        Data halte belum terverifikasi; garis jalan hanya ilustrasi dan bukan
        rute bus resmi.
      </p>
    </div>
  );
}

export default function RouteExplorer({
  stops,
  initialCorridor,
  initialDirection = "",
  initialStop = "",
}: RouteExplorerProps) {
  const availableCorridors = corridorNumbers.map((number) => ({
    number,
    stops: stops.filter((stop) => stop.corridor === number),
  }));
  const firstAvailableCorridor =
    availableCorridors.find((corridor) => corridor.stops.length > 0)?.number ?? 1;
  const requestedCorridor =
    initialCorridor !== undefined &&
    availableCorridors.some((corridor) => corridor.number === initialCorridor)
      ? initialCorridor
      : firstAvailableCorridor;
  const [corridorNumber, setCorridorNumber] = useState(requestedCorridor);
  const [direction, setDirection] = useState(initialDirection);
  const [search, setSearch] = useState(initialStop);
  const [selectedStopId, setSelectedStopId] = useState<number | null>(() => {
    const matchingStop = stops.find(
      (stop) =>
        stop.corridor === requestedCorridor &&
        stop.name === initialStop &&
        stop.direction === initialDirection
    );
    return matchingStop?.id ?? null;
  });

  const corridorStops = stops.filter((stop) => stop.corridor === corridorNumber);
  const directions = [...new Set(corridorStops.map((stop) => stop.direction))];
  const selectedDirection = directions.includes(direction)
    ? direction
    : (directions[0] ?? "");
  const directionStops = corridorStops
    .filter((stop) => stop.direction === selectedDirection)
    .sort((a, b) => a.stopOrder - b.stopOrder);
  const normalizedSearch = search.trim().toLocaleLowerCase("id");
  const visibleStops = directionStops.filter((stop) =>
    stop.name.toLocaleLowerCase("id").includes(normalizedSearch)
  );
  const activeStop =
    visibleStops.find((stop) => stop.id === selectedStopId) ??
    visibleStops[0] ??
    null;

  return (
    <main className="route-page">
      <header className="route-intro">
        <p className="route-eyebrow">Route explorer</p>
        <h1>Jelajahi rute Trans Jatim</h1>
        <p>
          Lihat urutan halte dan titik koordinat untuk koridor yang tersedia.
          Informasi rute pada halaman ini masih berupa data ilustratif.
        </p>
      </header>

      <section className="route-corridors" aria-label="Pilih koridor">
        {availableCorridors.map(({ number, stops: corridorData }) => {
          const firstDirection = corridorData[0]?.direction;
          const firstRoute = corridorData
            .filter((stop) => stop.direction === firstDirection)
            .sort((a, b) => a.stopOrder - b.stopOrder);
          const endpoints =
            firstRoute.length > 1
              ? `${firstRoute[0].name} ↔ ${firstRoute[firstRoute.length - 1].name}`
              : "Data halte belum tersedia";
          const isAvailable = corridorData.length > 0;
          const isSelected = corridorNumber === number;

          return (
            <button
              aria-pressed={isSelected}
              className={`route-corridor-card${isSelected ? " is-selected" : ""}`}
              disabled={!isAvailable}
              key={number}
              onClick={() => {
                setCorridorNumber(number);
                setDirection("");
                setSelectedStopId(null);
                setSearch("");
              }}
              type="button"
            >
              <span className={`route-corridor-badge corridor-${number}`}>
                C{number}
              </span>
              <span className="route-corridor-copy">
                <strong>Koridor {number}</strong>
                <span>
                  {isAvailable
                    ? `${endpoints} · ${new Set(corridorData.map((stop) => stop.direction)).size} arah`
                    : endpoints}
                </span>
              </span>
              {isAvailable ? (
                <span className="route-corridor-arrow" aria-hidden="true">
                  ›
                </span>
              ) : (
                <span className="route-corridor-status">Belum tersedia</span>
              )}
            </button>
          );
        })}
      </section>

      <section className="route-workspace" aria-label="Detail koridor">
        <div className="route-map-panel">
          <RouteMap stops={directionStops} selectedStopId={activeStop?.id ?? null} />
        </div>

        <aside className="route-stops-panel">
          <h2>Urutan halte</h2>
          {directions.length > 0 ? (
            <>
              <label className="route-field-label" htmlFor="route-direction">
                Arah perjalanan
              </label>
              <select
                className="route-select"
                id="route-direction"
                onChange={(event) => {
                  setDirection(event.target.value);
                  setSelectedStopId(null);
                }}
                value={selectedDirection}
              >
                {directions.map((routeDirection) => (
                  <option key={routeDirection} value={routeDirection}>
                    {routeDirection}
                  </option>
                ))}
              </select>

              <label className="route-search-label" htmlFor="route-stop-search">
                Cari halte
              </label>
              <input
                autoComplete="off"
                className="route-search-input"
                id="route-stop-search"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Ketik nama halte"
                type="search"
                value={search}
              />

              <p className="route-stop-count" aria-live="polite">
                {visibleStops.length} dari {directionStops.length} halte
              </p>
              {visibleStops.length > 0 ? (
                <ol className="route-stop-list">
                  {visibleStops.map((stop) => (
                    <li key={stop.id}>
                      <button
                        aria-pressed={stop.id === activeStop?.id}
                        className={`route-stop-button${stop.id === activeStop?.id ? " is-selected" : ""}`}
                        onClick={() => setSelectedStopId(stop.id)}
                        type="button"
                      >
                        <span className="route-stop-order">
                          {String(stop.stopOrder + 1).padStart(2, "0")}
                        </span>
                        <span className="route-stop-name">
                          {stop.name}
                          {stop.note ? (
                            <small>Lokasi perlu diverifikasi</small>
                          ) : null}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="route-no-stops">
                  Tidak ada halte yang cocok dengan pencarian.
                </p>
              )}
            </>
          ) : (
            <p className="route-no-stops">
              Data halte untuk koridor ini belum tersedia.
            </p>
          )}
        </aside>
      </section>
    </main>
  );
}
