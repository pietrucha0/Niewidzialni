import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import { createListing, listListings } from "@/lib/listings";
import { CATEGORIES, CITIES } from "@/components/niewidzialni/data";

export async function GET() {
  const u = await currentUser();
  return Response.json(listListings(u?.id));
}

export async function POST(req: Request) {
  const u = await currentUser();
  if (!u) return Response.json({ error: "Zaloguj się, aby dodać ogłoszenie." }, { status: 401 });
  const b = await req.json().catch(() => null);
  const type = b?.type === "szukam" ? "szukam" : "oferuje";
  if (type === "szukam" && u.role !== "organizacja")
    return Response.json({ error: "Ogłoszenia „Szukam pomocy” mogą dodawać tylko organizacje." }, { status: 403 });
  const title = String(b?.title ?? "").trim().slice(0, 150);
  const description = String(b?.description ?? "").trim().slice(0, 2000);
  if (!title || !description) return Response.json({ error: "Uzupełnij tytuł i opis." }, { status: 400 });
  const city = CITIES.includes(b?.city) ? b.city : CITIES[0];
  const category = CATEGORIES.includes(b?.category) ? b.category : CATEGORIES[0];

  let author = u.email.split("@")[0];
  if (u.role === "wolontariusz") {
    const p = db.prepare("SELECT name FROM volunteer_profiles WHERE user_id = ?").get(u.id) as { name: string } | undefined;
    if (p?.name) author = p.name;
  }
  if (u.role === "organizacja") {
    const p = db.prepare("SELECT name FROM org_profiles WHERE user_id = ?").get(u.id) as { name: string } | undefined;
    author = p?.name ?? "Moja organizacja";
  }
  return Response.json(createListing(u.id, author, { type, title, city, category, description }), { status: 201 });
}
