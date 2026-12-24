import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PlacePhoto from "@/components/place-photo";
import PlaceMap from "@/components/place-map";
import { formatDistance, places } from "@/lib/places";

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

      <section
        className="place-journey-section"
        aria-labelledby="place-ai-guide-heading"
      >
        <header className="place-journey-heading">
          <div>
            <p className="explore-eyebrow">AI travel guide</p>
            <h2 id="place-ai-guide-heading">
              Butuh panduan menuju {place.name}?
            </h2>
          </div>
          <p>
            Masukkan titik awal dan preferensimu. AI akan menyusun opsi dari
            data halte demo yang tersedia.
          </p>
        </header>
        <Link
          className="place-routes-link"
          href={`/guide?destination=${encodeURIComponent(place.name)}`}
        >
          Minta panduan AI <span aria-hidden="true">→</span>
        </Link>
      </section>

      <section className="place-detail-map-section" aria-labelledby="place-map-heading">
        <h2 id="place-map-heading">Peta lokasi</h2>
        <PlaceMap places={[place]} />
      </section>
    </main>
  );
}
