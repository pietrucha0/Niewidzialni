import { db } from "@/lib/db";
import { currentSessionHash, currentUser, hashPassword, verifyPassword } from "@/lib/auth";

export async function POST(req: Request) {
  const u = await currentUser();
  if (!u) return Response.json({ error: "Zaloguj się." }, { status: 401 });
  const b = await req.json().catch(() => null);
  const current = String(b?.current ?? "");
  const next = String(b?.next ?? "");
  const row = db.prepare("SELECT password_hash FROM users WHERE id = ?").get(u.id) as { password_hash: string };
  if (!verifyPassword(current, row.password_hash))
    return Response.json({ error: "Obecne hasło jest nieprawidłowe." }, { status: 400 });
  if (next.length < 8) return Response.json({ error: "Nowe hasło musi mieć min. 8 znaków." }, { status: 400 });
  if (next === current) return Response.json({ error: "Nowe hasło musi różnić się od obecnego." }, { status: 400 });

  db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(hashPassword(next), u.id);
  // Wyloguj pozostałe urządzenia, zostaw bieżącą sesję.
  const keep = await currentSessionHash();
  db.prepare("DELETE FROM sessions WHERE user_id = ? AND token_hash != ?").run(u.id, keep ?? "");
  return Response.json({ ok: true });
}
