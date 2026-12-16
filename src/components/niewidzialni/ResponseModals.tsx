"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Listing } from "./data";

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

type Resp = { id: number; isNew: boolean; message: string; email: string; role: string; time: string };

export function ResponsesModal({ listing, onClose, onSeen }: { listing: Listing; onClose: () => void; onSeen?: () => void }) {
  const [items, setItems] = useState<Resp[] | null>(null);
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
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <a href={`mailto:${r.email}`} className="font-semibold text-primary hover:underline">{r.email}</a>
                {r.isNew && <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">NOWE</span>}
              </span>
              <span>{r.time}</span>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm text-foreground">{r.message}</p>
          </div>
        ))}
      </div>
    </Shell>
  );
}
