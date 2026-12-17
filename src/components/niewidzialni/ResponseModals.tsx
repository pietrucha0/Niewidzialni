"use client";

import { useEffect, useState } from "react";
import { Check, MapPin, X } from "lucide-react";
import type { Listing, ResponseStatus } from "./data";

function Shell({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-foreground">{title}</h2>
          <button onClick={onClose} aria-label="Zamknij" className="rounded-full bg-muted p-2 text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function RespondModal({ listing, onClose, onSent }: { listing: Listing; onClose: () => void; onSent: () => void }) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function send() {
    setBusy(true);
    setError("");
    const res = await fetch(`/api/listings/${listing.id}/respond`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });
    setBusy(false);
    if (res.ok) onSent();
    else setError((await res.json().catch(() => null))?.error ?? "Nie udało się wysłać.");
  }

  return (
    <Shell title={listing.type === "szukam" ? "Zgłoś chęć pomocy" : "Skontaktuj się"} onClose={onClose}>
      <p className="mt-1 text-sm text-muted-foreground">{listing.title}</p>
      <textarea
        rows={4}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Napisz kilka słów: w czym możesz pomóc, kiedy masz czas…"
        className="mt-4 w-full rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm outline-none focus:border-primary focus:bg-card"
      />
      <p className="mt-2 text-xs text-muted-foreground">Autor ogłoszenia zobaczy Twoją wiadomość oraz adres email.</p>
      {error && <p role="alert" className="mt-3 text-sm font-semibold text-destructive">{error}</p>}
      <button
        onClick={send}
        disabled={busy || !message.trim()}
        className="mt-4 w-full rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground disabled:opacity-60"
      >
        Wyślij zgłoszenie
      </button>
    </Shell>
  );
}

type Resp = {
  id: number; isNew: boolean; status: ResponseStatus; message: string; email: string; role: string; time: string;
  name: string | null; city: string | null; about: string | null; skills: string[];
};

export function ResponsesModal({ listing, onClose, onSeen }: { listing: Listing; onClose: () => void; onSeen?: () => void }) {
  const [items, setItems] = useState<Resp[] | null>(null);

  async function decide(responseId: number, status: ResponseStatus) {
    const res = await fetch(`/api/listings/${listing.id}/responses`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ responseId, status }),
    });
    if (res.ok) setItems((prev) => prev?.map((r) => (r.id === responseId ? { ...r, status } : r)) ?? null);
    else alert("Nie udało się zapisać decyzji.");
  }
  useEffect(() => {
    fetch(`/api/listings/${listing.id}/responses`)
      .then((r) => (r.ok ? r.json() : []))
      .then(async (d) => {
        setItems(d);
        await fetch(`/api/listings/${listing.id}/responses`, { method: "POST" });
        onSeen?.();
      })
      .catch(() => setItems([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listing.id]);

  return (
    <Shell title="Zgłoszenia" onClose={onClose}>
      <p className="mt-1 text-sm text-muted-foreground">{listing.title}</p>
      <div className="mt-4 space-y-3">
        {items === null && <p className="text-sm text-muted-foreground">Ładowanie…</p>}
        {items?.length === 0 && <p className="text-sm text-muted-foreground">Nikt jeszcze się nie zgłosił.</p>}
        {items?.map((r) => (
          <div key={r.id} className="rounded-2xl border border-border bg-muted/50 p-4">
            <div className="flex items-start justify-between gap-2 text-xs text-muted-foreground">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-foreground">{r.name || r.email.split("@")[0]}</span>
                  <span className="rounded-full bg-card px-2 py-0.5 text-[10px] font-semibold">
                    {r.role === "organizacja" ? "Organizacja" : "Wolontariusz"}
                  </span>
                  {r.isNew && <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">NOWE</span>}
                </p>
                <a href={`mailto:${r.email}`} className="mt-0.5 block break-all font-semibold text-primary hover:underline">{r.email}</a>
              </div>
              <span className="shrink-0">{r.time}</span>
            </div>
            {(r.city || r.skills.length > 0) && (
              <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold">
                {r.city && (
                  <span className="flex items-center gap-1 rounded-full bg-card px-2 py-0.5 text-foreground">
                    <MapPin className="h-3 w-3 text-primary" /> {r.city}
                  </span>
                )}
                {r.skills.map((s) => (
                  <span key={s} className="rounded-full bg-primary/12 px-2 py-0.5 text-primary">{s}</span>
                ))}
              </div>
            )}
            {r.about && <p className="mt-2 text-xs italic text-muted-foreground">{r.about}</p>}
            <p className="mt-2 whitespace-pre-wrap text-sm text-foreground">{r.message}</p>
            {r.status === "nowe" ? (
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => decide(r.id, "przyjete")}
                  className="flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-bold text-primary-foreground"
                >
                  <Check className="h-3.5 w-3.5" /> Przyjmij
                </button>
                <button
                  onClick={() => decide(r.id, "odrzucone")}
                  className="flex items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-bold text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" /> Odrzuć
                </button>
              </div>
            ) : (
              <div className="mt-3 flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                    r.status === "przyjete" ? "bg-primary/12 text-primary" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {r.status === "przyjete" ? "Przyjęte" : "Odrzucone"}
                </span>
                <button
                  onClick={() => decide(r.id, "nowe")}
                  className="text-xs font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  Cofnij decyzję
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </Shell>
  );
}
