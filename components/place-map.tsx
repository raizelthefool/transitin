import InteractiveMap from "@/components/interactive-map";
import type { Place } from "@/lib/places";

export default function PlaceMap({ places }: { places: Place[] }) {
  return (
    <div className="places-map">
      <InteractiveMap
        ariaLabel="Peta destinasi di Malang"
        className="places-map-canvas"
        places={places}
      />
      <div className="places-map-location">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
        Malang, Jawa Timur
      </div>
      {places.length === 0 ? (
        <p className="places-map-empty">Tidak ada destinasi untuk ditampilkan.</p>
      ) : null}
      <p className="places-map-note">
        Lokasi destinasi merupakan perkiraan.
      </p>
    </div>
  );
}
