"use client";

import { useState, type FormEvent } from "react";
import {
  isAiRouteGuide,
  isTravelPreference,
  type AiRouteGuide,
  type RouteGuideStepMode,
  type TravelPreference,
} from "@/lib/ai-route-guide";

const modeLabels: Record<RouteGuideStepMode, string> = {
  walking: "Jalan kaki",
  "public-transit": "Transportasi umum",
  angkot: "Angkot",
  ojol: "Ojol",
  info: "Info",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export default function AiRoutePlanner({
  initialOrigin = "",
  initialDestination = "",
}: {
  initialOrigin?: string;
  initialDestination?: string;
}) {
  const [origin, setOrigin] = useState(initialOrigin);
  const [destination, setDestination] = useState(initialDestination);
  const [preference, setPreference] = useState<TravelPreference>("any");
  const [consent, setConsent] = useState(false);
  const [guide, setGuide] = useState<AiRouteGuide | null>(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setGuide(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          origin: origin.trim(),
          destination: destination.trim(),
          preference,
          consent,
        }),
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        setError("Respons server tidak dapat dibaca. Coba lagi nanti.");
        return;
      }

      if (!response.ok) {
        setError(
          isRecord(payload) && typeof payload.error === "string"
            ? payload.error
            : "Panduan belum dapat dibuat. Coba lagi nanti."
        );
        return;
      }

      if (!isAiRouteGuide(payload)) {
        setError("Format panduan dari server tidak valid. Silakan coba lagi.");
        return;
      }

      setGuide(payload);
    } catch {
      setError("Tidak dapat terhubung ke server. Periksa koneksi lalu coba lagi.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="ai-guide-workspace">
      <form
        aria-busy={isSubmitting}
        className="ai-guide-form"
        onSubmit={handleSubmit}
      >
        <div className="ai-guide-form-grid">
          <label>
            <span>Berangkat dari</span>
            <input
              autoComplete="off"
              maxLength={120}
              minLength={2}
              onChange={(event) => setOrigin(event.target.value)}
              placeholder="Contoh: Kasin, Stasiun Malang"
              required
              value={origin}
            />
            <small>Gunakan nama area atau tempat umum, bukan alamat sensitif.</small>
          </label>

          <label>
            <span>Tujuan</span>
            <input
              autoComplete="off"
              maxLength={120}
              minLength={2}
              onChange={(event) => setDestination(event.target.value)}
              placeholder="Contoh: Universitas Brawijaya"
              required
              value={destination}
            />
          </label>

          <label className="ai-guide-preference">
            <span>Preferensi perjalanan</span>
            <select
              onChange={(event) => {
                if (isTravelPreference(event.target.value)) {
                  setPreference(event.target.value);
                }
              }}
              value={preference}
            >
              <option value="any">Fleksibel</option>
              <option value="public-transit">Utamakan angkutan umum</option>
              <option value="walking">Utamakan jalan kaki</option>
              <option value="ride-hailing">Sertakan opsi ojol</option>
            </select>
          </label>
        </div>

        <label className="ai-guide-consent">
          <input
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            required
            type="checkbox"
          />
          <span>
            Saya setuju lokasi asal, tujuan, preferensi perjalanan, dan data
            halte demo dikirim ke Gemini untuk membuat panduan. Pada layanan
            gratis, Google dapat menggunakan konten tersebut untuk meningkatkan
            produknya. API key tetap di server. Jangan masukkan alamat rumah
            atau informasi sensitif.
          </span>
        </label>

        <button
          className="ai-guide-submit"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Menyusun panduan..." : "Buat panduan AI"}
          {!isSubmitting ? <span aria-hidden="true">→</span> : null}
        </button>
      </form>

      {error ? (
        <p className="ai-guide-error" role="alert">
          {error}
        </p>
      ) : null}

      {guide ? (
        <section
          aria-labelledby="ai-guide-result-title"
          aria-live="polite"
          className="ai-guide-result"
        >
          <div className="ai-guide-result-heading">
            <span className="ai-guide-result-mark" aria-hidden="true">
              AI
            </span>
            <div>
              <p className="ai-guide-eyebrow">Panduan perjalanan</p>
              <h2 id="ai-guide-result-title">{guide.title}</h2>
            </div>
          </div>
          <p className="ai-guide-overview">{guide.overview}</p>

          <ol className="ai-guide-steps">
            {guide.steps.map((step, index) => (
              <li key={`${step.mode}-${step.title}-${index}`}>
                <span className="ai-guide-step-number">{index + 1}</span>
                <div>
                  <div className="ai-guide-step-heading">
                    <span className="ai-guide-mode">
                      {modeLabels[step.mode]}
                    </span>
                    <h3>{step.title}</h3>
                  </div>
                  <p>{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          {guide.alternatives.length > 0 ? (
            <div className="ai-guide-extra">
              <h3>Alternatif</h3>
              <ul>
                {guide.alternatives.map((alternative) => (
                  <li key={alternative}>{alternative}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {guide.warnings.length > 0 ? (
            <div className="ai-guide-warnings">
              <h3>Perlu diperhatikan</h3>
              <ul>
                {guide.warnings.map((warning) => (
                  <li key={warning}>{warning}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      <p className="ai-guide-disclaimer">
        Jawaban dibuat AI dari data halte demo yang belum diverifikasi. Jadwal,
        tarif, trayek, jarak, dan kondisi layanan dapat berubah; cek kembali
        kepada operator atau petugas setempat sebelum berangkat.
      </p>
    </div>
  );
}
