import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import SiteHeader from "@/components/site-header";
import SiteBrand from "@/components/site-brand";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Transitin",
  description:
    "Temukan tempat menarik dan jelajahi transportasi umum di kota Anda. Demo saat ini menggunakan data Malang.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <div className="site-shell">
          <a className="skip-link" href="#main-content">
            Lewati ke konten utama
          </a>
          <SiteHeader />
          <div className="site-content" id="main-content" tabIndex={-1}>
            {children}
          </div>
          <footer className="site-footer">
            <div className="site-footer-inner">
              <SiteBrand />
              <p className="site-footer-tagline">
                Jelajahi kota. Bergerak lebih cerdas.
              </p>
              <Link className="site-footer-link" href="/about#data">
                Data &amp; acknowledgments <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
