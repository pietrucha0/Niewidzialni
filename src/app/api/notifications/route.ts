import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";

export async function GET() {
  const u = await currentUser();
  if (!u) return Response.json({ count: 0 });
  const { n } = db
    .prepare(
      `SELECT COUNT(*) AS n FROM responses r JOIN listings l ON l.id = r.listing_id
       WHERE l.user_id = ? AND r.seen = 0`,
    )
    .get(u.id) as { n: number };
  return Response.json({ count: n });
}
