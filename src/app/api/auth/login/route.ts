import { db } from "@/lib/db";
import { verifyPassword, startSession } from "@/lib/auth";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const email = String(b?.email ?? "").trim().toLowerCase();
  const password = String(b?.password ?? "");
  const u = db.prepare("SELECT id, email, role, password_hash FROM users WHERE email = ?").get(email) as
    | { id: number; email: string; role: string; password_hash: string }
    | undefined;
  if (!u || !verifyPassword(password, u.password_hash))
    return Response.json({ error: "Nieprawidłowy email lub hasło." }, { status: 401 });
  await startSession(u.id);
  return Response.json({ id: u.id, email: u.email, role: u.role });
}
