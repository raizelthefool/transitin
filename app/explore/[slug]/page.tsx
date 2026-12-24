import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PlaceArtwork from "@/components/place-artwork";
import PlaceMap from "@/components/place-map";
import { places } from "@/lib/places";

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
        title: `${place.name} | Malang Transit`,
        description: place.description,
      }
    : { title: "Destinasi tidak ditemukan | Malang Transit" };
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
          <PlaceArtwork
            className="place-detail-artwork"
            kind={place.artwork}
          />
          <figcaption>
            Ilustrasi destinasi. Lokasi pada peta merupakan perkiraan.
          </figcaption>
        </figure>

        <aside className="place-transit-card">
          <h2>Menuju ke sini dengan Trans Jatim</h2>
          <dl>
            <div>
              <dt>Halte terdekat</dt>
              <dd>Belum terverifikasi</dd>
            </div>
            <div>
              <dt>Koridor</dt>
              <dd>Belum terkonfirmasi</dd>
            </div>
            <div>
              <dt>Jarak dan waktu berjalan</dt>
              <dd>Belum tersedia</dd>
            </div>
          </dl>
          <p>
            Hubungan destinasi dengan halte masih perlu diverifikasi sebelum
            informasi perjalanan dapat ditampilkan.
          </p>
          <Link className="place-routes-link" href="/routes">
            Lihat daftar rute
          </Link>
        </aside>
      </section>

      <section className="place-detail-map-section" aria-labelledby="place-map-heading">
        <h2 id="place-map-heading">Peta lokasi</h2>
        <PlaceMap places={[place]} />
      </section>
    </main>
  );
}
