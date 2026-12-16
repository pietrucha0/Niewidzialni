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
      `SELECT r.id, r.seen, r.message, r.created_at, u.email, u.role FROM responses r
       JOIN users u ON u.id = r.user_id WHERE r.listing_id = ? ORDER BY r.created_at DESC`,
    )
    .all(id) as { id: number; seen: number; message: string; created_at: number; email: string; role: string }[];
  return Response.json(rows.map((r) => ({ id: r.id, isNew: r.seen === 0, message: r.message, email: r.email, role: r.role, time: relativeTime(r.created_at) })));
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
