"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { CATEGORIES, CITIES } from "./data";
import type { OrgProfile } from "@/lib/orgProfile";

const input =
  "w-full rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:bg-card";

export function EditProfileModal({
  profile,
  onClose,
  onSave,
}: {
  profile: OrgProfile;
  onClose: () => void;
  onSave: (p: OrgProfile) => void;
}) {
  const [draft, setDraft] = useState(profile);
  const toggle = (c: string) =>
    setDraft((d) => ({
      ...d,
      needs: d.needs.includes(c) ? d.needs.filter((n) => n !== c) : [...d.needs, c],
    }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 p-4 backdrop-blur-sm">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ ...draft, name: draft.name.trim() || "Moja organizacja" });
        }}
        className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-8"
      >
        <div className="flex items-start justify-between">
          <h2 className="font-display text-2xl font-bold text-foreground">Profil organizacji</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij"
            className="rounded-full bg-muted p-2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <label className="block text-xs font-semibold text-muted-foreground">
          Nazwa
          <input
            className={`${input} mt-1`}
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          />
        </label>
        <label className="block text-xs font-semibold text-muted-foreground">
          Miasto
          <select
            className={`${input} mt-1`}
            value={draft.city}
            onChange={(e) => setDraft({ ...draft, city: e.target.value })}
          >
            {CITIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-semibold text-muted-foreground">
          Opis
          <textarea
            rows={4}
            className={`${input} mt-1`}
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          />
        </label>
        <div>
          <p className="text-xs font-semibold text-muted-foreground">Czego potrzebujecie</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => toggle(c)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  draft.needs.includes(c)
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <button
          type="submit"
          className="w-full rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)]"
        >
          Zapisz profil
        </button>
      </form>
    </div>
  );
}
