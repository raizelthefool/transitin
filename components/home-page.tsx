"use client";

import Link from "next/link";
import { useState } from "react";
import InteractiveMap from "@/components/interactive-map";
import PlacePhoto from "@/components/place-photo";
import type { Halte } from "@/lib/halte";
import { formatDistance, getPlaceCategoryLabel, places } from "@/lib/places";

function HeroArtwork() {
  return (
    <div className="home-hero-art" aria-hidden="true">
      <svg viewBox="0 0 440 250" fill="none">
        <rect width="440" height="250" rx="28" fill="#E9F4F1" />
        <path
          d="M35 178H112L154 136H211L263 84H392"
          stroke="#3269E8"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M50 71H113L154 113H225L278 166H392"
          stroke="#ED741D"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g fill="#fff" stroke="#3269E8" strokeWidth="4">
          <circle cx="55" cy="178" r="7" />
          <circle cx="112" cy="178" r="7" />
          <circle cx="154" cy="136" r="7" />
          <circle cx="211" cy="136" r="7" />
          <circle cx="263" cy="84" r="7" />
          <circle cx="392" cy="84" r="7" />
        </g>
        <g fill="#fff" stroke="#ED741D" strokeWidth="4">
          <circle cx="50" cy="71" r="7" />
          <circle cx="113" cy="71" r="7" />
          <circle cx="154" cy="113" r="7" />
          <circle cx="225" cy="113" r="7" />
          <circle cx="278" cy="166" r="7" />
          <circle cx="392" cy="166" r="7" />
        </g>
        <g transform="rotate(-7 224 126)">
          <rect x="133" y="70" width="178" height="106" rx="26" fill="#193447" />
          <rect x="150" y="85" width="32" height="38" rx="7" fill="#D9F0ED" />
          <rect x="190" y="85" width="32" height="38" rx="7" fill="#D9F0ED" />
          <rect x="230" y="85" width="32" height="38" rx="7" fill="#D9F0ED" />
          <rect x="270" y="85" width="25" height="38" rx="7" fill="#D9F0ED" />
          <path d="M143 137H302V151H143Z" fill="#4AA9A0" />
          <circle cx="174" cy="171" r="17" fill="#102330" />
          <circle cx="270" cy="171" r="17" fill="#102330" />
          <circle cx="174" cy="171" r="7" fill="#B9CED1" />
          <circle cx="270" cy="171" r="7" fill="#B9CED1" />
        </g>
        <path
          d="M350 127c0-13 10-23 23-23s23 10 23 23c0 18-23 43-23 43s-23-25-23-43Z"
          fill="#07877F"
        />
        <circle cx="373" cy="126" r="7" fill="#fff" />
        <circle cx="28" cy="29" r="2" fill="#B2D6CF" />
        <circle cx="50" cy="29" r="2" fill="#B2D6CF" />
        <circle cx="72" cy="29" r="2" fill="#B2D6CF" />
        <circle cx="28" cy="48" r="2" fill="#B2D6CF" />
        <circle cx="50" cy="48" r="2" fill="#B2D6CF" />
        <circle cx="72" cy="48" r="2" fill="#B2D6CF" />
      </svg>
    </div>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function HomePage({ stops }: { stops: Halte[] }) {
  const [showCorridorOne, setShowCorridorOne] = useState(true);
  const corridorOneStops = stops
    .filter((stop) => stop.corridor === 1)
    .sort((a, b) => a.stopOrder - b.stopOrder);
  const directions = [...new Set(corridorOneStops.map((stop) => stop.direction))];
  const [direction, setDirection] = useState("");
  const selectedDirection = directions.includes(direction)
    ? direction
    : (directions[0] ?? "");
  const directionStops = corridorOneStops.filter(
    (stop) => stop.direction === selectedDirection
  );
  const availableCorridors = new Set(stops.map((stop) => stop.corridor)).size;
  const routes =
    showCorridorOne && directionStops.length > 0
      ? [{ corridor: 1, stops: directionStops }]
      : [];

  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="home-location-pill">
            <LocationIcon />
            Malang, East Java
          </p>
          <h1 id="home-title">
            Explore Malang,
            <br />
            <span>One Ride at a Time.</span>
          </h1>
          <p className="home-hero-description">
            Get to know Trans Jatim routes, preview bus tracking, and discover
            places worth a stop around Malang.
          </p>
          <div className="home-hero-actions">
            <Link className="home-primary-action" href="/routes">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h13l-3-3M20 17H7l3 3" />
              </svg>
              Explore Routes
              <span aria-hidden="true">→</span>
            </Link>
            <Link className="home-secondary-action" href="/explore">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="8.5" />
                <path d="m8.5 12 2.2 2.2 4.8-5" />
              </svg>
              Find Nearby Places
            </Link>
            <Link className="home-secondary-action" href="/guide">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z" />
                <path d="M4 5.5v15M8 7h8M8 11h6" />
              </svg>
              AI Trip Guide
            </Link>
          </div>
        </div>
        <HeroArtwork />
      </section>

      <section className="home-transit-section" aria-labelledby="transit-map-title">
        <div className="home-section-heading">
          <div>
            <h2 id="transit-map-title">
              Transit map <span className="home-demo-badge">Demo mode</span>
            </h2>
            <p>Explore sample stops and their approximate route on the map.</p>
          </div>
          <Link className="home-open-tracker" href="/tracking">
            Open tracker <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="home-map-workspace">
          <div className="home-map-frame">
            <InteractiveMap
              ariaLabel="Interactive OpenStreetMap with sample stops and Malang destinations"
              className="home-map-canvas"
              places={places}
              routes={routes}
            />
            <div className="home-map-location">
              <LocationIcon />
              Malang, East Java
            </div>
            <p className="home-map-note">
              Sample locations; road-following path is illustrative, not an
              official bus route.
            </p>
          </div>

          <aside className="home-map-sidebar" aria-label="Map controls and legend">
            <div>
              <h3>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 7h16M4 17h16M8 4l-4 3 4 3M16 14l4 3-4 3" />
                </svg>
                Corridors
              </h3>
              <p className="home-sidebar-hint">Choose what to show on the map.</p>
              <button
                aria-pressed={showCorridorOne}
                className={`home-corridor-toggle${showCorridorOne ? " is-on" : ""}`}
                onClick={() => setShowCorridorOne((visible) => !visible)}
                type="button"
              >
                <span className="home-corridor-badge">C1</span>
                <span className="home-corridor-label">
                  <strong>Corridor 1</strong>
                  <small>
                    {directions.length} sample directions
                  </small>
                </span>
                <span className="home-toggle-switch" aria-hidden="true" />
              </button>
              <div className="home-corridor-toggle is-unavailable" aria-disabled="true">
                <span className="home-corridor-badge is-orange">C2</span>
                <span className="home-corridor-label">
                  <strong>Corridor 2</strong>
                  <small>Not available yet</small>
                </span>
                <span className="home-corridor-status">Soon</span>
              </div>
              {directions.length > 1 ? (
                <div className="home-direction-picker" aria-label="Choose direction">
                  {directions.map((routeDirection) => (
                    <button
                      aria-pressed={selectedDirection === routeDirection}
                      key={routeDirection}
                      onClick={() => setDirection(routeDirection)}
                      type="button"
                    >
                      {routeDirection}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="home-map-legend">
              <h3>Map legend</h3>
              <span>
                <i className="home-legend-stop" aria-hidden="true" />
                Sample stop
              </span>
              <span>
                <LocationIcon />
                Place
              </span>
            </div>

            <div className="home-demo-notice">
              <strong>
                <span aria-hidden="true">ⓘ</span> You&apos;re viewing demo data
              </strong>
              <p>
                Stop coordinates need verification. Live GPS data is not
                connected.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="home-highlights" aria-label="Transit overview">
        <Link className="home-highlight-card" href="/routes">
          <span className="home-highlight-icon is-blue" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 7h13l-3-3M20 17H7l3 3" />
            </svg>
          </span>
          <span>
            <strong>{availableCorridors} corridor{availableCorridors === 1 ? "" : "s"}</strong>
            <small>With sample data</small>
          </span>
          <span className="home-highlight-arrow" aria-hidden="true">›</span>
        </Link>
        <Link className="home-highlight-card" href="/routes">
          <span className="home-highlight-icon is-teal" aria-hidden="true">
            <LocationIcon />
          </span>
          <span>
            <strong>{directionStops.length} sample stops</strong>
            <small>Locations not verified</small>
          </span>
          <span className="home-highlight-arrow" aria-hidden="true">›</span>
        </Link>
        <Link className="home-highlight-card" href="/explore">
          <span className="home-highlight-icon is-orange" aria-hidden="true">
            <LocationIcon />
          </span>
          <span>
            <strong>{places.length} places</strong>
            <small>Destinations to discover</small>
          </span>
          <span className="home-highlight-arrow" aria-hidden="true">›</span>
        </Link>
        <Link className="home-highlight-card" href="/tracking">
          <span className="home-highlight-icon is-purple" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 19V9M10 19V5M16 19v-7M22 19V8" />
            </svg>
          </span>
          <span>
            <strong>Demo tracking</strong>
            <small>Live GPS not connected</small>
          </span>
          <span className="home-highlight-arrow" aria-hidden="true">›</span>
        </Link>
      </section>

      <section className="home-places-section" aria-labelledby="home-places-title">
        <div className="home-section-heading">
          <div>
            <p className="home-section-eyebrow">Off the bus</p>
            <h2 id="home-places-title">Worth a stop</h2>
            <p>A few local favorites for your next day out in Malang.</p>
          </div>
          <Link className="home-open-tracker" href="/explore">
            Explore all places <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="home-place-grid">
          {places.map((place) => (
            <Link
              className="place-card home-place-card"
              href={`/explore/${place.slug}`}
              key={place.slug}
            >
              <div className="place-card-media">
                <PlacePhoto place={place} className="place-card-photo" />
                <span className="place-category">
                  {getPlaceCategoryLabel(place.category)}
                </span>
                <span className="place-photo-credit">
                  Photo: {place.photo.artist} · {place.photo.licenseName}
                </span>
              </div>
              <div className="place-card-content">
                <h3>{place.name}</h3>
                <p>{place.description}</p>
                <div className="place-card-footer">
                  <span>
                    <LocationIcon />
                    {place.transitAccess
                      ? `~${formatDistance(place.transitAccess.distanceMeters)} walk to ${place.transitAccess.stopName}`
                      : "Stop not verified"}
                  </span>
                  <strong>View details <span aria-hidden="true">→</span></strong>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <p className="home-photo-note">
          Photo credits and usage licenses are listed on each destination page.
        </p>
      </section>
    </main>
  );
}
