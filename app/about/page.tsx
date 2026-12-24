import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tentang | Malang Transit",
  description:
    "Tentang prototipe Malang Transit, sumber peta, dan batasan informasi yang ditampilkan.",
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <header className="about-intro">
        <p className="about-eyebrow">About this project</p>
        <h1>Kenali Malang. Bergerak lebih cerdas.</h1>
        <p>
          Malang Transit adalah prototipe berfokus pada Kota Malang untuk
          menjelajahi layanan Trans Jatim dan menemukan tempat menarik di
          sekitarnya.
        </p>
      </header>

      <section className="about-cards" aria-label="Informasi proyek">
        <article className="about-card">
          <span className="about-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 7h14M5 12h9M5 17h14" />
              <circle cx="16" cy="12" r="2" />
              <circle cx="9" cy="17" r="2" />
            </svg>
          </span>
          <h2>Data koridor</h2>
          <p>
            Data halte yang tersedia saat ini mencakup Koridor 1 dalam dua arah.
            Data Koridor 2 belum tersedia, dan beberapa koordinat masih perlu
            diverifikasi.
          </p>
        </article>

        <article className="about-card">
          <span className="about-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </span>
          <h2>Peta dan data rute</h2>
          <p>
            Peta dasar menggunakan tile OpenStreetMap. Garis rute
            menghubungkan koordinat halte sampel; garis tersebut bukan geometri
            jalan resmi.
          </p>
        </article>

        <article className="about-card">
          <span className="about-card-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 19V5M8 19v-4M12 19V9M16 19V6M20 19V3" />
            </svg>
          </span>
          <h2>Ketersediaan GPS</h2>
          <p>
            Belum ada umpan GPS resmi yang terhubung. Posisi bus di mode demo
            disimulasikan dan tidak menunjukkan lokasi, layanan, atau waktu
            kedatangan bus sebenarnya.
          </p>
        </article>
      </section>

      <section className="about-credits" id="data" aria-labelledby="credits-title">
        <h2 id="credits-title">Data &amp; acknowledgments</h2>
        <p>
          Peta dasar menggunakan data{" "}
          <a
            href="https://www.openstreetmap.org/copyright"
            rel="noreferrer"
            target="_blank"
          >
            OpenStreetMap contributors
          </a>{" "}
          . Laporkan masalah peta melalui{" "}
          <a
            href="https://www.openstreetmap.org/fixthemap"
            rel="noreferrer"
            target="_blank"
          >
            OpenStreetMap
          </a>
          . Ilustrasi destinasi dibuat untuk prototipe dan bukan foto dokumentasi.
        </p>
        <div className="about-actions">
          <Link href="/routes">Jelajahi rute</Link>
          <Link href="/explore">Jelajahi tempat</Link>
          <Link href="/tracking">Bus tracker</Link>
        </div>
      </section>
    </main>
  );
}
