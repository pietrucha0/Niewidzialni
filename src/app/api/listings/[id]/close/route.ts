import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import { getListing } from "@/lib/listings";

// Autor kończy ogłoszenie ({ closed: true }) albo wznawia je ({ closed: false }).
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await currentUser();
  if (!u) return Response.json({ error: "Zaloguj się." }, { status: 401 });
  const id = Number((await params).id);
  const b = await req.json().catch(() => null);
  if (typeof b?.closed !== "boolean") return Response.json({ error: "Brak pola closed." }, { status: 400 });
  const res = db
    .prepare("UPDATE listings SET closed = ? WHERE id = ? AND user_id = ?")
    .run(b.closed ? 1 : 0, id, u.id);
  if (res.changes === 0)
    return Response.json({ error: "Nie znaleziono ogłoszenia lub nie jesteś jego autorem." }, { status: 404 });
  return Response.json(getListing(id, u.id));
}
