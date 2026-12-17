import { db } from "@/lib/db";
import { hashPassword, startSession } from "@/lib/auth";
import { matchCategories } from "@/lib/volunteers";
import { CITIES } from "@/components/niewidzialni/data";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const email = String(b?.email ?? "").trim().toLowerCase();
  const password = String(b?.password ?? "");
  const role = b?.role === "organizacja" ? "organizacja" : "wolontariusz";
  if (!/^\S+@\S+\.\S+$/.test(email)) return Response.json({ error: "Podaj poprawny email." }, { status: 400 });
  if (password.length < 8) return Response.json({ error: "Hasło musi mieć min. 8 znaków." }, { status: 400 });
  if (db.prepare("SELECT 1 FROM users WHERE email = ?").get(email))
    return Response.json({ error: "Konto z tym emailem już istnieje." }, { status: 409 });

  const { lastInsertRowid } = db
    .prepare("INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)")
    .run(email, hashPassword(password), role);
  const id = Number(lastInsertRowid);
  if (role === "organizacja") {
    const city = String(b?.city ?? "").trim() || "Warszawa";
    const needs = String(b?.skills ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    db.prepare("INSERT INTO org_profiles (user_id, name, city, needs) VALUES (?, ?, ?, ?)").run(
      id, "Moja organizacja", city, JSON.stringify(needs),
    );
  } else {
    const city = CITIES.find((c) => c.toLowerCase() === String(b?.city ?? "").trim().toLowerCase()) ?? "";
    db.prepare("INSERT INTO volunteer_profiles (user_id, city, skills) VALUES (?, ?, ?)").run(
      id, city, JSON.stringify(matchCategories(String(b?.skills ?? ""))),
    );
  }
  await startSession(id);
  return Response.json({ id, email, role });
}
