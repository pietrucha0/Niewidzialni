import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import { getListing } from "@/lib/listings";
import { CATEGORIES, CITIES } from "@/components/niewidzialni/data";

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await currentUser();
  if (!u) return Response.json({ error: "Zaloguj się." }, { status: 401 });
  const { id } = await params;
  const res = db.prepare("DELETE FROM listings WHERE id = ? AND user_id = ?").run(Number(id), u.id);
  if (res.changes === 0)
    return Response.json({ error: "Nie znaleziono ogłoszenia lub nie jesteś jego autorem." }, { status: 404 });
  return Response.json({ ok: true });
}

// Edycja treści własnego ogłoszenia (typ ogłoszenia pozostaje bez zmian).
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await currentUser();
  if (!u) return Response.json({ error: "Zaloguj się." }, { status: 401 });
  const id = Number((await params).id);
  const b = await req.json().catch(() => null);
  const title = String(b?.title ?? "").trim().slice(0, 150);
  const description = String(b?.description ?? "").trim().slice(0, 2000);
  if (!title || !description) return Response.json({ error: "Uzupełnij tytuł i opis." }, { status: 400 });
  const city = CITIES.includes(b?.city) ? b.city : CITIES[0];
  const category = CATEGORIES.includes(b?.category) ? b.category : CATEGORIES[0];
  const res = db
    .prepare("UPDATE listings SET title = ?, description = ?, city = ?, category = ? WHERE id = ? AND user_id = ?")
    .run(title, description, city, category, id, u.id);
  if (res.changes === 0)
    return Response.json({ error: "Nie znaleziono ogłoszenia lub nie jesteś jego autorem." }, { status: 404 });
  return Response.json(getListing(id, u.id));
}
