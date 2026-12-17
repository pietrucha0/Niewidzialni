import { db } from "@/lib/db";
import { currentUser } from "@/lib/auth";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const u = await currentUser();
  if (!u) return Response.json({ error: "Zaloguj się, aby się zgłosić." }, { status: 401 });
  const id = Number((await params).id);
  const l = db.prepare("SELECT user_id, closed FROM listings WHERE id = ?").get(id) as
    | { user_id: number | null; closed: number }
    | undefined;
  if (!l) return Response.json({ error: "Nie znaleziono ogłoszenia." }, { status: 404 });
  if (l.user_id === null)
    return Response.json({ error: "To przykładowe ogłoszenie, nie przyjmuje zgłoszeń." }, { status: 400 });
  if (l.closed) return Response.json({ error: "To ogłoszenie jest już zakończone." }, { status: 400 });
  if (l.user_id === u.id) return Response.json({ error: "Nie możesz zgłosić się do własnego ogłoszenia." }, { status: 400 });
  const b = await req.json().catch(() => null);
  const message = String(b?.message ?? "").trim().slice(0, 1000);
  if (!message) return Response.json({ error: "Napisz krótką wiadomość." }, { status: 400 });
  try {
    db.prepare("INSERT INTO responses (listing_id, user_id, message, created_at) VALUES (?,?,?,?)").run(id, u.id, message, Date.now());
  } catch {
    return Response.json({ error: "Już zgłosiłeś się do tego ogłoszenia." }, { status: 409 });
  }
  return Response.json({ ok: true }, { status: 201 });
}
