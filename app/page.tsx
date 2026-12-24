import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Page() {
  const { rows } = await db.query(
    "SELECT id, arah, nama FROM halte WHERE koridor = 1 ORDER BY arah, urutan"
  );
  const arah = [...new Set(rows.map((r) => r.arah))];
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-3xl font-bold">Transitin</h1>
      <div className="mt-6 grid gap-8 sm:grid-cols-2">
        {arah.map((a) => (
          <section key={a}>
            <h2 className="font-semibold">Koridor 1 {a}</h2>
            <ol className="mt-2 list-decimal pl-6">
              {rows.filter((r) => r.arah === a).map((r) => <li key={r.id}>{r.nama}</li>)}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}
