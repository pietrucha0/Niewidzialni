import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";

// responses: nowe zgłoszenia do moich ogłoszeń; decisions: decyzje autorów w sprawie moich zgłoszeń.
export async function GET() {
  const u = await currentUser();
  if (!u) return Response.json({ count: 0, responses: 0, decisions: 0 });
  const { responses } = db
    .prepare(
      `SELECT COUNT(*) AS responses FROM responses r JOIN listings l ON l.id = r.listing_id
       WHERE l.user_id = ? AND r.seen = 0`,
    )
    .get(u.id) as { responses: number };
  const { decisions } = db
    .prepare("SELECT COUNT(*) AS decisions FROM responses WHERE user_id = ? AND status_seen = 0")
    .get(u.id) as { decisions: number };
  return Response.json({ count: responses + decisions, responses, decisions });
}

// Oznacza decyzje w sprawie moich zgłoszeń jako zobaczone.
export async function POST() {
  const u = await currentUser();
  if (!u) return Response.json({ error: "Zaloguj się." }, { status: 401 });
  const res = db.prepare("UPDATE responses SET status_seen = 1 WHERE user_id = ? AND status_seen = 0").run(u.id);
  return Response.json({ updated: Number(res.changes) });
}
