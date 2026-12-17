"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound } from "lucide-react";
import { VolunteerProfileForm } from "@/components/niewidzialni/VolunteerProfileForm";

type Me = { id: number; email: string; role: "wolontariusz" | "organizacja" };

const input =
  "mt-1 w-full rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:bg-card";

export default function AccountPage() {
  const [me, setMe] = useState<Me | null | undefined>(undefined);
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [repeat, setRepeat] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/me")
      .then((r) => r.json())
      .then((d) => setMe(d.user ?? null))
      .catch(() => setMe(null));
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (next !== repeat) return setMsg({ ok: false, text: "Nowe hasła nie są takie same." });
    setBusy(true);
    const res = await fetch("/api/auth/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ current, next }),
    });
    setBusy(false);
    if (res.ok) {
      setCurrent("");
      setNext("");
      setRepeat("");
      setMsg({ ok: true, text: "Hasło zmienione. Inne urządzenia zostały wylogowane." });
    } else {
      setMsg({ ok: false, text: (await res.json().catch(() => null))?.error ?? "Nie udało się zmienić hasła." });
    }
  }

  if (me === undefined) return null;
  if (me === null)
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="text-muted-foreground">Zaloguj się, aby zobaczyć ustawienia konta.</p>
        <Link href="/dashboard" className="mt-4 inline-block font-semibold text-primary hover:underline">
          Przejdź do logowania
        </Link>
      </main>
    );

  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <Link
        href="/dashboard"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" /> Panel
      </Link>
      <h1 className="font-display text-3xl font-extrabold text-foreground">Konto</h1>
      <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 rounded-3xl border border-border bg-card p-6 text-sm shadow-[var(--shadow-card)]">
        <dt className="font-semibold text-muted-foreground">Email</dt>
        <dd className="break-all text-foreground">{me.email}</dd>
        <dt className="font-semibold text-muted-foreground">Rola</dt>
        <dd className="text-foreground">{me.role === "organizacja" ? "Organizacja" : "Wolontariusz"}</dd>
      </dl>

      {me.role === "wolontariusz" ? (
        <VolunteerProfileForm />
      ) : (
        <p className="mt-6 rounded-3xl border border-border bg-card p-6 text-sm text-muted-foreground shadow-[var(--shadow-card)]">
          Profil organizacji edytujesz na stronie{" "}
          <Link href="/organizacje/moja" className="font-semibold text-primary hover:underline">
            Mój profil
          </Link>
          .
        </p>
      )}

      <form
        onSubmit={submit}
        className="mt-6 space-y-4 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
      >
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
          <KeyRound className="h-5 w-5 text-primary" /> Zmień hasło
        </h2>
        <label className="block text-xs font-semibold text-muted-foreground">
          Obecne hasło
          <input type="password" required autoComplete="current-password" className={input} value={current} onChange={(e) => setCurrent(e.target.value)} />
        </label>
        <label className="block text-xs font-semibold text-muted-foreground">
          Nowe hasło (min. 8 znaków)
          <input type="password" required minLength={8} autoComplete="new-password" className={input} value={next} onChange={(e) => setNext(e.target.value)} />
        </label>
        <label className="block text-xs font-semibold text-muted-foreground">
          Powtórz nowe hasło
          <input type="password" required minLength={8} autoComplete="new-password" className={input} value={repeat} onChange={(e) => setRepeat(e.target.value)} />
        </label>
        {msg && (
          <p
            role={msg.ok ? "status" : "alert"}
            className={`rounded-2xl px-4 py-3 text-sm font-semibold ${msg.ok ? "bg-primary/12 text-primary" : "bg-destructive/10 text-destructive"}`}
          >
            {msg.text}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground disabled:opacity-60"
        >
          Zmień hasło
        </button>
      </form>
    </main>
  );
}
