import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import { CATEGORIES, CITIES } from "@/components/niewidzialni/data";

export async function GET() {
  const u = await currentUser();
  if (!u || u.role !== "organizacja") return Response.json({ error: "Brak dostępu." }, { status: 403 });
  const r = db.prepare("SELECT name, city, description, needs FROM org_profiles WHERE user_id = ?").get(u.id) as
    | { name: string; city: string; description: string; needs: string }
    | undefined;
  if (!r) return Response.json({ error: "Brak profilu." }, { status: 404 });
  return Response.json({ ...r, needs: JSON.parse(r.needs) });
}

export async function PUT(req: Request) {
  const u = await currentUser();
  if (!u || u.role !== "organizacja") return Response.json({ error: "Brak dostępu." }, { status: 403 });
  const b = await req.json().catch(() => null);
  const name = String(b?.name ?? "").trim().slice(0, 100) || "Moja organizacja";
  const city = CITIES.includes(b?.city) ? b.city : CITIES[0];
  const description = String(b?.description ?? "").slice(0, 1000);
  const needs = (Array.isArray(b?.needs) ? b.needs : []).filter((n: unknown) => CATEGORIES.includes(n as string));
  db.prepare(
    `INSERT INTO org_profiles (user_id, name, city, description, needs) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET name=excluded.name, city=excluded.city,
       description=excluded.description, needs=excluded.needs`,
  ).run(u.id, name, city, description, JSON.stringify(needs));
  return Response.json({ name, city, description, needs });
}
