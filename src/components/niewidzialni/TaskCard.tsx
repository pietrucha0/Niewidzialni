"use client";

import { MapPin, Tag, HandHeart, MessageCircle, Clock } from "lucide-react";
import type { Listing } from "./data";

export function TaskCard({ listing }: { listing: Listing }) {
  const needsHelp = listing.type === "szukam";

  return (
    <article className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-transform hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            needsHelp
              ? "bg-primary/12 text-primary"
              : "bg-secondary text-secondary-foreground"
          }`}
        >
          {needsHelp ? "Szuka pomocy" : "Oferuje pomoc"}
        </span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" /> {listing.time}
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-foreground">
        {listing.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-muted-foreground">{listing.author}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {listing.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-foreground">
          <MapPin className="h-3.5 w-3.5 text-primary" /> {listing.city}
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-foreground">
          <Tag className="h-3.5 w-3.5 text-primary" /> {listing.category}
        </span>
      </div>

      {needsHelp ? (
        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.02] active:scale-[0.98]">
          <HandHeart className="h-4 w-4" /> Pomagam
        </button>
      ) : (
        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-primary bg-transparent px-5 py-3.5 text-sm font-bold text-primary transition-colors hover:bg-primary/8">
          <MessageCircle className="h-4 w-4" /> Skontaktuj się
        </button>
      )}
    </article>
  );
}
