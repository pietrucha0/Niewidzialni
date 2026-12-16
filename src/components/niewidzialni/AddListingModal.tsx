"use client";

import { useState } from "react";
import { X, HandHeart, HeartHandshake } from "lucide-react";
import { CATEGORIES, CITIES, type Listing, type Role } from "./data";

export function AddListingModal({
  role,
  initial,
  onClose,
  onCreate,
}: {
  role: Role;
  initial?: Listing;
  onClose: () => void;
  onCreate: (listing: Omit<Listing, "id" | "time" | "author">) => void;
}) {
  const isVolunteer = role === "wolontariusz";
  const editing = !!initial;
  const [type, setType] = useState<Listing["type"] | null>(
    initial?.type ?? (isVolunteer ? "oferuje" : null),
  );
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(initial?.category ?? CATEGORIES[0]);
  const [city, setCity] = useState(initial?.city ?? CITIES[0]);
  const [description, setDescription] = useState(initial?.description ?? "");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              {editing ? "Edytuj ogłoszenie" : "Dodaj ogłoszenie"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {editing
              ? "Zmień treść ogłoszenia. Typ ogłoszenia pozostaje bez zmian."
              : isVolunteer
              ? "Jako wolontariusz publikujesz ogłoszenie typu „Oferuję pomoc”."
              : type
                ? "Uzupełnij szczegóły ogłoszenia."
                : "Wybierz rodzaj ogłoszenia."}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Zamknij"
            className="rounded-full bg-muted p-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!type ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              onClick={() => setType("szukam")}
              className="rounded-2xl border border-border bg-muted/50 p-5 text-left transition-colors hover:border-primary hover:bg-primary/8"
            >
              <HandHeart className="h-6 w-6 text-primary" />
              <p className="mt-3 font-bold text-foreground">Szukam pomocy</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Opisz, czego potrzebujesz Ty lub Twoja organizacja.
              </p>
            </button>
            <button
              onClick={() => setType("oferuje")}
              className="rounded-2xl border border-border bg-muted/50 p-5 text-left transition-colors hover:border-primary hover:bg-primary/8"
            >
              <HeartHandshake className="h-6 w-6 text-primary" />
              <p className="mt-3 font-bold text-foreground">Oferuję pomoc</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Podziel się swoim czasem i umiejętnościami.
              </p>
            </button>
          </div>
        ) : (
          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              onCreate({ type, title, category, city, description });
            }}
          >
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                Tytuł
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="np. Naprawa rur w świetlicy"
                className="w-full rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:bg-card"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                  Kategoria
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                  Miasto
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
                >
                  {CITIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                Opis
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Opisz krótko sprawę..."
                className="w-full resize-none rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:bg-card"
              />
            </div>
            <div className="flex gap-3 pt-2">
              {!isVolunteer && !editing && (
                <button
                  type="button"
                  onClick={() => setType(null)}
                  className="rounded-2xl border border-border px-5 py-3.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
                >
                  Wstecz
                </button>
              )}
              <button
                type="submit"
                className="flex-1 rounded-2xl bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.01]"
              >
                {editing ? "Zapisz zmiany" : "Opublikuj ogłoszenie"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}