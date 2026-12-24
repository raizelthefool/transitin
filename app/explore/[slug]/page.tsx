import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PlacePhoto from "@/components/place-photo";
import PlaceMap from "@/components/place-map";
import {
  formatDistance,
  kasinToUbDemoTrip,
  places,
  type Place,
} from "@/lib/places";

function getOsmWalkingDirectionsUrl(
  from: { latitude: number; longitude: number },
  to: { latitude: number; longitude: number }
) {
  const url = new URL("https://www.openstreetmap.org/directions");
  url.searchParams.set("engine", "fossgis_osrm_foot");
  url.searchParams.set(
    "route",
    `${from.latitude},${from.longitude};${to.latitude},${to.longitude}`
  );
  return url.toString();
}

function getGoogleMapsDirectionsUrl(
  mode: "driving" | "transit",
  from: { latitude: number; longitude: number },
  to: { latitude: number; longitude: number }
) {
  const url = new URL("https://www.google.com/maps/dir/");
  url.searchParams.set("api", "1");
  url.searchParams.set("origin", `${from.latitude},${from.longitude}`);
  url.searchParams.set("destination", `${to.latitude},${to.longitude}`);
  url.searchParams.set("travelmode", mode);
  return url.toString();
}

function KasinToUbRecommendation({ place }: { place: Place }) {
  const trip = kasinToUbDemoTrip;
  const walkingDirectionsUrl = getOsmWalkingDirectionsUrl(
    trip.origin,
    trip.boardingStop
  );
  const drivingDirectionsUrl = getGoogleMapsDirectionsUrl(
    "driving",
    trip.origin,
    trip.boardingStop
  );
  const transitDirectionsUrl = getGoogleMapsDirectionsUrl(
    "transit",
    trip.origin,
    trip.boardingStop
  );
  const finalWalkDirectionsUrl = getOsmWalkingDirectionsUrl(
    trip.alightingStop,
    place
  );

  return (
    <section
      className="place-journey-section"
      aria-labelledby="sample-journey-heading"
    >
      <header className="place-journey-heading">
        <div>
          <p className="explore-eyebrow">Contoh perjalanan · data demo</p>
          <h2 id="sample-journey-heading">Area Kasin → Universitas Brawijaya</h2>
        </div>
        <p>
          Pilih cara menuju halte Kajoetangan, lalu lanjutkan dengan koridor
          sampel.
        </p>
      </header>

      <div className="place-journey-grid">
        <article className="place-journey-leg">
          <span className="place-journey-step">1</span>
          <h3>Area Kasin → halte Kajoetangan</h3>
          <p>
            Jarak jalan kaki diperkirakan{" "}
            <strong>{formatDistance(trip.walkingDistanceMeters)}</strong> atau
            sekitar {trip.walkingMinutes} menit.
          </p>
          <div className="place-journey-options">
            <div className="place-journey-option">
              <div>
                <strong>Jalan kaki</strong>
                <span>
                  {formatDistance(trip.walkingDistanceMeters)} · ~
                  {trip.walkingMinutes} menit
                </span>
              </div>
              <a href={walkingDirectionsUrl} rel="noreferrer" target="_blank">
                Lihat rute <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="place-journey-option">
              <div>
                <strong>Ojol</strong>
                <span>
                  ± {formatDistance(trip.drivingDistanceMeters)} via jalan
                </span>
              </div>
              <a href={drivingDirectionsUrl} rel="noreferrer" target="_blank">
                Buka rute <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="place-journey-option">
              <div>
                <strong>Angkot GA/AG</strong>
                <span>Trayek belum terverifikasi</span>
              </div>
              <a href={transitDirectionsUrl} rel="noreferrer" target="_blank">
                Cek transit <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

        <article className="place-journey-leg">
          <span className="place-journey-step">2</span>
          <h3>Lanjut ke kampus</h3>
          <dl className="place-journey-details">
            <div>
              <dt>Halte naik</dt>
              <dd>{trip.boardingStop.name}</dd>
            </div>
            <div>
              <dt>Koridor pada data demo</dt>
              <dd>Koridor 1 · arah {trip.direction}</dd>
            </div>
            <div>
              <dt>Halte turun</dt>
              <dd>{trip.alightingStop.name}</dd>
            </div>
            <div>
              <dt>Jalan kaki ke UB</dt>
              <dd>
                {formatDistance(trip.finalWalkDistanceMeters)} · ~
                {trip.finalWalkMinutes} menit
              </dd>
            </div>
          </dl>
          <a
            className="place-journey-final-link"
            href={finalWalkDirectionsUrl}
            rel="noreferrer"
            target="_blank"
          >
            Lihat rute jalan kaki ke kampus <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>

      <p className="place-journey-note">
        Jarak dihitung dari titik contoh di area Kasin ke titik kampus, bukan
        lokasi GPS pengguna atau gerbang tertentu. Halte dan koridor di aplikasi
        adalah data sampel yang belum diverifikasi sebagai layanan aktif; tarif,
        jadwal, serta trayek GA/AG perlu dicek sebelum berangkat.
      </p>
    </section>
  );
}

export function generateStaticParams() {
  return places.map((place) => ({ slug: place.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/explore/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const place = places.find((item) => item.slug === slug);

  return place
    ? {
        title: `${place.name} | Transitin`,
        description: place.description,
      }
    : { title: "Destinasi tidak ditemukan | Transitin" };
}

export default async function PlaceDetailPage({
  params,
}: PageProps<"/explore/[slug]">) {
  const { slug } = await params;
  const place = places.find((item) => item.slug === slug);

  if (!place) {
    notFound();
  }

  return (
    <main className="place-detail-page">
      <Link className="place-back-link" href="/explore">
        <span aria-hidden="true">←</span> Kembali ke destinasi
      </Link>

      <header className="place-detail-heading">
        <p className="explore-eyebrow">{place.category}</p>
        <h1>{place.name}</h1>
        <p>{place.description}</p>
      </header>

      <section className="place-detail-overview">
        <figure className="place-detail-figure">
          <PlacePhoto
            className="place-detail-photo"
            place={place}
            priority
            sizes="(max-width: 700px) 100vw, 55vw"
          />
          <figcaption>
            Foto oleh {place.photo.artist} ·{" "}
            <a href={place.photo.sourceUrl} rel="noreferrer" target="_blank">
              sumber foto
            </a>{" "}
            ·{" "}
            <a href={place.photo.licenseUrl} rel="noreferrer" target="_blank">
              {place.photo.licenseName}
            </a>
          </figcaption>
        </figure>

        <aside className="place-transit-card">
          <h2>Referensi akses transit</h2>
          <dl>
            <div>
              <dt>Halte rujukan</dt>
              <dd>{place.transitAccess?.stopName ?? "Belum terverifikasi"}</dd>
            </div>
            <div>
              <dt>Koridor / arah</dt>
              <dd>
                {place.transitAccess
                  ? `Koridor 1 · ${place.transitAccess.direction}`
                  : "Belum terkonfirmasi"}
              </dd>
            </div>
            <div>
              <dt>Jarak jalan kaki</dt>
              <dd>
                {place.transitAccess
                  ? `${formatDistance(place.transitAccess.distanceMeters)} · ~${place.transitAccess.walkingMinutes} menit`
                  : "Belum tersedia"}
              </dd>
            </div>
          </dl>
          <p>
            {place.transitAccess
              ? "Estimasi dari titik kampus ke halte pada data sampel OpenStreetMap; nama, posisi halte, dan layanan perlu diverifikasi di lapangan."
              : "Hubungan destinasi dengan halte masih perlu diverifikasi sebelum informasi perjalanan dapat ditampilkan."}
          </p>
          <Link className="place-routes-link" href="/routes">
            Lihat daftar rute
          </Link>
        </aside>
      </section>

      {place.slug === "universitas-brawijaya" ? (
        <KasinToUbRecommendation place={place} />
      ) : null}

      <section className="place-detail-map-section" aria-labelledby="place-map-heading">
        <h2 id="place-map-heading">Peta lokasi</h2>
        <PlaceMap places={[place]} />
      </section>
    </main>
  );
}
