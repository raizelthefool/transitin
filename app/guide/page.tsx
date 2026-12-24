import type { Metadata } from "next";
import Link from "next/link";
import AiRoutePlanner from "@/components/ai-route-planner";

export const metadata: Metadata = {
  title: "AI Route Guide | Transitin",
  description:
    "Minta panduan perjalanan di Malang berdasarkan data halte dan koridor yang tersedia.",
};

function getInitialValue(value: string | string[] | undefined) {
  const text = Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
  return text.trim().slice(0, 120);
}

export default async function GuidePage({
  searchParams,
}: PageProps<"/guide">) {
  const params = await searchParams;

  return (
    <main className="ai-guide-page">
      <Link className="place-back-link" href="/">
        <span aria-hidden="true">←</span> Kembali ke beranda
      </Link>

      <header className="ai-guide-intro">
        <p className="explore-eyebrow">AI travel planner</p>
        <h1>Jalan-jalan di Malang, lebih terarah.</h1>
        <p>
          Beri tahu titik asal, tujuan, dan preferensimu. AI akan menyusun
          panduan berdasarkan data halte demo yang tersedia.
        </p>
      </header>

      <AiRoutePlanner
        initialDestination={getInitialValue(params.destination)}
        initialOrigin={getInitialValue(params.origin)}
      />
    </main>
  );
}
