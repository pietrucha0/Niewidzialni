import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import { CATEGORIES, CITIES } from "@/components/niewidzialni/data";
import type { VolunteerProfile } from "@/lib/volunteers";

export async function GET() {
  const u = await currentUser();
  if (!u || u.role !== "wolontariusz") return Response.json({ error: "Brak dostępu." }, { status: 403 });
  const r = db.prepare("SELECT name, city, about, skills FROM volunteer_profiles WHERE user_id = ?").get(u.id) as
    | { name: string; city: string; about: string; skills: string }
    | undefined;
  const profile: VolunteerProfile = r
    ? { ...r, skills: JSON.parse(r.skills) }
    : { name: "", city: "", about: "", skills: [] };
  return Response.json(profile);
}

export async function PUT(req: Request) {
  const u = await currentUser();
  if (!u || u.role !== "wolontariusz") return Response.json({ error: "Brak dostępu." }, { status: 403 });
  const b = await req.json().catch(() => null);
  const profile: VolunteerProfile = {
    name: String(b?.name ?? "").trim().slice(0, 80),
    city: CITIES.includes(b?.city) ? b.city : "",
    about: String(b?.about ?? "").trim().slice(0, 500),
    skills: (Array.isArray(b?.skills) ? b.skills : []).filter((s: unknown) => CATEGORIES.includes(s as string)),
  };
  db.prepare(
    `INSERT INTO volunteer_profiles (user_id, name, city, about, skills) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET name=excluded.name, city=excluded.city,
       about=excluded.about, skills=excluded.skills`,
  ).run(u.id, profile.name, profile.city, profile.about, JSON.stringify(profile.skills));
  return Response.json(profile);
}
