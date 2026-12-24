"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { getPlaceCategoryLabel, places } from "@/lib/places";

interface SearchStop {
  id: number;
  koridor: number;
  arah: string;
  urutan: number;
  nama: string;
}

interface SearchResult {
  key: string;
  label: string;
  detail: string;
  icon: "place" | "corridor" | "stop";
  href: string | null;
}

function isSearchStop(value: unknown): value is SearchStop {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const stop = value as Record<string, unknown>;
  return (
    typeof stop.id === "number" &&
    typeof stop.koridor === "number" &&
    typeof stop.arah === "string" &&
    typeof stop.urutan === "number" &&
    typeof stop.nama === "string"
  );
}

function ResultIcon({ type }: { type: SearchResult["icon"] }) {
  if (type === "corridor") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 7h13l-3-3M20 17H7l3 3" />
      </svg>
    );
  }

  if (type === "stop") {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 20h16M6 20V8l6-4 6 4v12M9 11h.01M15 11h.01M9 15h.01M15 15h.01M11 20v-3h2v3" />
    </svg>
  );
}

export default function SiteSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [stops, setStops] = useState<SearchStop[]>([]);
  const [stopStatus, setStopStatus] = useState<
    "idle" | "loading" | "loaded" | "error"
  >("idle");
  const [stopError, setStopError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      inputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function loadStops() {
    if (stopStatus === "loading" || stopStatus === "loaded") {
      return;
    }

    setStopStatus("loading");
    void fetch("/api/halte")
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Permintaan data halte gagal (${response.status}).`);
        }

        const payload: unknown = await response.json();
        if (!Array.isArray(payload) || !payload.every(isSearchStop)) {
          throw new Error("Format data halte tidak dikenali.");
        }

        return payload;
      })
      .then((items: SearchStop[]) => {
        setStops(items);
        setStopError("");
        setStopStatus("loaded");
      })
      .catch((error: unknown) => {
        setStopError(
          error instanceof Error
            ? error.message
            : "Data halte tidak dapat dimuat."
        );
        setStopStatus("error");
      });
  }

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id");
    const matches = (value: string) =>
      normalizedQuery.length === 0 ||
      value.toLocaleLowerCase("id").includes(normalizedQuery);

    const placeResults: SearchResult[] = places
      .filter((place) =>
        matches(`${place.name} ${place.category} ${place.description}`)
      )
      .map((place) => ({
        key: `place-${place.slug}`,
        label: place.name,
        detail: getPlaceCategoryLabel(place.category),
        icon: "place",
        href: `/explore/${place.slug}`,
      }));

    const corridorResults: SearchResult[] = [1, 2].flatMap(
      (corridor): SearchResult[] => {
        const isAvailable = stops.some((stop) => stop.koridor === corridor);
        const isLoaded = stopStatus === "loaded";
        const detail = isAvailable
          ? "Sample route"
          : isLoaded
            ? "Not available yet"
            : stopStatus === "error"
              ? "Route data unavailable"
              : "Loading route data…";

        if (!matches(`Corridor ${corridor} Koridor ${corridor} ${detail}`)) {
          return [];
        }

        return [
          {
            key: `corridor-${corridor}`,
            label: `Corridor ${corridor}`,
            detail,
            icon: "corridor" as const,
            href: isAvailable ? `/routes?corridor=${corridor}` : null,
          },
        ];
      }
    );

    const matchingStops = stops
      .filter((stop) =>
        matches(
          `${stop.nama} corridor ${stop.koridor} koridor ${stop.koridor} ${stop.arah} sample stop halte sampel`
        )
      )
      .slice(0, normalizedQuery ? 10 : 7)
      .map((stop) => {
        const params = new URLSearchParams({
          stop: stop.nama,
          direction: stop.arah,
          corridor: String(stop.koridor),
        });

        return {
          key: `stop-${stop.id}`,
          label: stop.nama,
          detail: `Corridor ${stop.koridor} · ${stop.arah} · Sample stop`,
          icon: "stop" as const,
          href: `/routes?${params.toString()}`,
        };
      });

    return [...placeResults, ...corridorResults, ...matchingStops].slice(0, 14);
  }, [query, stopStatus, stops]);

  function closeDialog() {
    setIsOpen(false);
  }

  return (
    <>
      <button
        aria-label="Open search"
        aria-haspopup="dialog"
        className="site-search-trigger"
        onClick={() => {
          setIsOpen(true);
          loadStops();
        }}
        type="button"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m15.5 15.5 4 4" />
        </svg>
        <span>Search</span>
      </button>

      <dialog
        aria-labelledby="site-search-title"
        className="site-search-dialog"
        onCancel={closeDialog}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeDialog();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeDialog();
          }
        }}
        onClose={() => setIsOpen(false)}
        ref={dialogRef}
      >
        <div className="site-search-dialog-content">
          <div className="site-search-dialog-heading">
            <h2 id="site-search-title">Search Malang Transit</h2>
            <button
              aria-label="Close search"
              className="site-search-close"
              onClick={closeDialog}
              type="button"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <label className="site-search-input-wrap">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.3" />
              <path d="m15.5 15.5 4 4" />
            </svg>
            <span className="visually-hidden">
              Find a place, corridor, or sample stop
            </span>
            <input
              autoComplete="off"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a place, corridor or sample stop"
              ref={inputRef}
              type="search"
              value={query}
            />
          </label>

          {stopStatus === "loading" ? (
            <p className="site-search-status" role="status">
              Loading sample stops…
            </p>
          ) : null}
          {stopStatus === "error" ? (
            <div className="site-search-error" role="alert">
              <p>Sample stops could not be loaded. {stopError}</p>
              <button onClick={loadStops} type="button">
                Try again
              </button>
            </div>
          ) : null}

          {results.length > 0 ? (
            <>
              <p className="visually-hidden" role="status">
                {results.length} search results
              </p>
              <ul className="site-search-results">
                {results.map((result) => (
                  <li key={result.key}>
                    {result.href ? (
                      <Link
                        className="site-search-result"
                        href={result.href}
                        onClick={closeDialog}
                      >
                        <span className="site-search-result-icon">
                          <ResultIcon type={result.icon} />
                        </span>
                        <strong>{result.label}</strong>
                        <span className="site-search-result-detail">
                          {result.detail}
                        </span>
                        <span
                          className="site-search-result-arrow"
                          aria-hidden="true"
                        >
                          ›
                        </span>
                      </Link>
                    ) : (
                      <div
                        aria-disabled="true"
                        className="site-search-result is-disabled"
                      >
                        <span className="site-search-result-icon">
                          <ResultIcon type={result.icon} />
                        </span>
                        <strong>{result.label}</strong>
                        <span className="site-search-result-detail">
                          {result.detail}
                        </span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </>
          ) : stopStatus !== "loading" && stopStatus !== "error" ? (
            <p className="site-search-empty" role="status">
              No places, corridors, or sample stops match that search.
            </p>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
