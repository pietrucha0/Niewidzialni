"use client";

import { useEffect, useState } from "react";
import { UserRound } from "lucide-react";
import { CATEGORIES, CITIES } from "./data";
import type { VolunteerProfile } from "@/lib/volunteers";

const input =
  "mt-1 w-full rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:bg-card";

export function VolunteerProfileForm() {
  const [p, setP] = useState<VolunteerProfile | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/volunteer-profile")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setP(d ?? { name: "", city: "", about: "", skills: [] }))
      .catch(() => setP({ name: "", city: "", about: "", skills: [] }));
  }, []);

  if (!p) return null;

  const set = (patch: Partial<VolunteerProfile>) => {
    setMsg(null);
    setP({ ...p, ...patch });
  };
  const toggle = (c: string) =>
    set({ skills: p.skills.includes(c) ? p.skills.filter((s) => s !== c) : [...p.skills, c] });

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const res = await fetch("/api/volunteer-profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(p),
    });
    setBusy(false);
    if (res.ok) {
      setP(await res.json());
      setMsg({ ok: true, text: "Profil zapisany." });
    } else {
      setMsg({ ok: false, text: "Nie udało się zapisać profilu." });
    }
  }

  return (
    <form
      onSubmit={save}
      className="mt-6 space-y-4 rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
    >
      <div>
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
          <UserRound className="h-5 w-5 text-primary" /> Profil wolontariusza
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Autorzy ogłoszeń zobaczą te dane przy Twoich zgłoszeniach. Imię pojawi się też jako autor Twoich ogłoszeń.
        </p>
      </div>
      <label className="block text-xs font-semibold text-muted-foreground">
        Imię lub nazwa wyświetlana
        <input
          className={input}
          maxLength={80}
          placeholder="np. Anna W."
          value={p.name}
          onChange={(e) => set({ name: e.target.value })}
        />
      </label>
      <label className="block text-xs font-semibold text-muted-foreground">
        Miasto
        <select className={input} value={p.city} onChange={(e) => set({ city: e.target.value })}>
          <option value="">— nie podano —</option>
          {CITIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <div>
        <p className="text-xs font-semibold text-muted-foreground">W czym możesz pomóc</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              type="button"
              key={c}
              aria-pressed={p.skills.includes(c)}
              onClick={() => toggle(c)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                p.skills.includes(c) ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <label className="block text-xs font-semibold text-muted-foreground">
        O mnie
        <textarea
          className={`${input} min-h-24 resize-y`}
          maxLength={500}
          placeholder="Kilka słów o sobie i o tym, kiedy masz czas."
          value={p.about}
          onChange={(e) => set({ about: e.target.value })}
        />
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
        Zapisz profil
      </button>
    </form>
  );
}
