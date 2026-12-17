import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import { relativeTime } from "@/lib/listings";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await currentUser();
  if (!u) return Response.json({ error: "Zaloguj się." }, { status: 401 });
  const id = Number((await params).id);
  const own = db.prepare("SELECT 1 FROM listings WHERE id = ? AND user_id = ?").get(id, u.id);
  if (!own) return Response.json({ error: "Brak dostępu." }, { status: 403 });
  const rows = db
    .prepare(
      `SELECT r.id, r.seen, r.status, r.message, r.created_at, u.email, u.role,
         COALESCE(NULLIF(vp.name, ''), op.name) AS name, COALESCE(NULLIF(vp.city, ''), op.city) AS city,
         vp.about, vp.skills
       FROM responses r JOIN users u ON u.id = r.user_id
       LEFT JOIN volunteer_profiles vp ON vp.user_id = u.id
       LEFT JOIN org_profiles op ON op.user_id = u.id
       WHERE r.listing_id = ? ORDER BY r.created_at DESC`,
    )
    .all(id) as {
    id: number; seen: number; status: string; message: string; created_at: number; email: string; role: string;
    name: string | null; city: string | null; about: string | null; skills: string | null;
  }[];
  return Response.json(
    rows.map((r) => ({
      id: r.id, isNew: r.seen === 0, status: r.status, message: r.message, email: r.email, role: r.role,
      time: relativeTime(r.created_at),
      name: r.name || null, city: r.city || null, about: r.about || null,
      skills: r.skills ? (JSON.parse(r.skills) as string[]) : [],
    })),
  );
}

// Oznacza zgłoszenia do ogłoszenia jako przeczytane (wywoływane po ich wyświetleniu).
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await currentUser();
  if (!u) return Response.json({ error: "Zaloguj się." }, { status: 401 });
  const id = Number((await params).id);
  const res = db
    .prepare("UPDATE responses SET seen = 1 WHERE listing_id = ? AND listing_id IN (SELECT id FROM listings WHERE user_id = ?)")
    .run(id, u.id);
  return Response.json({ updated: Number(res.changes) });
}

// Autor ogłoszenia przyjmuje lub odrzuca zgłoszenie.
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await currentUser();
  if (!u) return Response.json({ error: "Zaloguj się." }, { status: 401 });
  const id = Number((await params).id);
  const b = await req.json().catch(() => null);
  const status = b?.status;
  if (!["nowe", "przyjete", "odrzucone"].includes(status))
    return Response.json({ error: "Nieprawidłowy status." }, { status: 400 });
  const res = db
    .prepare(
      `UPDATE responses SET status_seen = CASE WHEN ? = 'nowe' THEN 1 WHEN status = ? THEN status_seen ELSE 0 END,
       status = ?, seen = 1 WHERE id = ? AND listing_id = ?
       AND listing_id IN (SELECT id FROM listings WHERE user_id = ?)`,
    )
    .run(status, status, status, Number(b?.responseId), id, u.id);
  if (res.changes === 0) return Response.json({ error: "Nie znaleziono zgłoszenia." }, { status: 404 });
  return Response.json({ ok: true, status });
}
