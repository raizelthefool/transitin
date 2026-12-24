"use client";

import Link from "next/link";
import { useState } from "react";
import PlacePhoto from "@/components/place-photo";
import PlaceMap from "@/components/place-map";
import { formatDistance, type Place } from "@/lib/places";

export default function ExplorePlaces({ places }: { places: Place[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const categories = [...new Set(places.map((place) => place.category))];
  const normalizedQuery = query.trim().toLocaleLowerCase("id");
  const visiblePlaces = places.filter((place) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${place.name} ${place.category} ${place.description}`
        .toLocaleLowerCase("id")
        .includes(normalizedQuery);
    const matchesCategory = category === "all" || place.category === category;
    return matchesQuery && matchesCategory;
  });
  const hasFilters = query.length > 0 || category !== "all";

  return (
    <main className="explore-page">
      <header className="explore-intro">
        <p className="explore-eyebrow">Discover the city</p>
        <h1>Jelajahi tempat di Malang</h1>
        <p>
          Temukan destinasi dan kampus. Jarak ke halte kampus adalah perkiraan
          dari data demo, bukan informasi layanan resmi.
        </p>
      </header>

      <section className="explore-filters" aria-label="Filter destinasi">
        <div className="explore-filter-controls">
          <label className="visually-hidden" htmlFor="place-search">
            Cari destinasi
          </label>
          <input
            autoComplete="off"
            className="explore-input"
            id="place-search"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari destinasi"
            type="search"
            value={query}
          />

          <label className="visually-hidden" htmlFor="place-category">
            Kategori destinasi
          </label>
          <select
            className="explore-select"
            id="place-category"
            onChange={(event) => setCategory(event.target.value)}
            value={category}
          >
            <option value="all">Semua kategori</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label className="visually-hidden" htmlFor="place-corridor">
            Filter koridor
          </label>
          <select className="explore-select" disabled id="place-corridor">
            <option>Koridor belum terverifikasi</option>
          </select>

          <label className="visually-hidden" htmlFor="place-stop">
            Filter halte
          </label>
          <select className="explore-select" disabled id="place-stop">
            <option>Halte belum terverifikasi</option>
          </select>

          <label className="visually-hidden" htmlFor="place-distance">
            Filter jarak berjalan
          </label>
          <select className="explore-select" disabled id="place-distance">
            <option>Jarak belum tersedia</option>
          </select>
        </div>
        <div className="explore-filter-summary">
          <p aria-live="polite">
            {visiblePlaces.length} destinasi
            <span className="explore-filter-note">
              Filter rute, halte, dan jarak belum aktif.
            </span>
          </p>
          <button
            className="explore-clear-button"
            disabled={!hasFilters}
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            type="button"
          >
            Bersihkan filter
          </button>
        </div>
      </section>

      {visiblePlaces.length > 0 ? (
        <section className="place-grid" aria-label="Daftar destinasi">
          {visiblePlaces.map((place) => (
            <Link
              className="place-card"
              href={`/explore/${place.slug}`}
              key={place.slug}
            >
              <div className="place-card-media">
                <PlacePhoto place={place} className="place-card-photo" />
                <span className="place-category">{place.category}</span>
                <span className="place-photo-credit">
                  Foto: {place.photo.artist} · {place.photo.licenseName}
                </span>
              </div>
              <div className="place-card-content">
                <h2>{place.name}</h2>
                <p>{place.description}</p>
                <div className="place-card-footer">
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                    {place.transitAccess
                      ? `≈ ${formatDistance(place.transitAccess.distanceMeters)} jalan ke ${place.transitAccess.stopName}`
                      : "Halte belum terverifikasi"}
                  </span>
                  <strong>Lihat detail <span aria-hidden="true">→</span></strong>
                </div>
              </div>
            </Link>
          ))}
        </section>
      ) : (
        <p className="explore-empty">
          Tidak ada destinasi yang cocok. Coba kata kunci atau kategori lain.
        </p>
      )}

      <section className="explore-map-section" aria-labelledby="places-map-heading">
        <div className="explore-map-heading">
          <h2 id="places-map-heading">Destinasi pada peta</h2>
          <span>{visiblePlaces.length} lokasi</span>
        </div>
        <PlaceMap places={visiblePlaces} />
      </section>
    </main>
  );
}
