import type { Metadata } from "next";
import HomePage from "@/components/home-page";
import type { Halte } from "@/lib/halte";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Malang Transit | Jelajahi Malang",
  description:
    "Jelajahi rute Trans Jatim, lihat peta halte, dan temukan tempat menarik di Malang.",
};

export default async function Page() {
  const { rows } = await db.query<Halte>(
    `SELECT
      id,
      koridor AS corridor,
      arah AS direction,
      urutan AS "stopOrder",
      nama AS name,
      latitude,
      longitude,
      catatan AS note
    FROM halte
    ORDER BY koridor, arah, urutan`
  );

  return <HomePage stops={rows} />;
}
