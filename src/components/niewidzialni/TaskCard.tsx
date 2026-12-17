"use client";

import { MapPin, Tag, HandHeart, MessageCircle, Clock, Trash2, Inbox, Check, Pencil, Lock, RotateCcw } from "lucide-react";
import Link from "next/link";
import type { Listing } from "./data";

export function TaskCard({
  listing,
  onDelete,
  onEdit,
  onRespond,
  onShowResponses,
  onToggleClosed,
}: {
  listing: Listing;
  onDelete?: () => void;
  onEdit?: () => void;
  onRespond?: () => void;
  onShowResponses?: () => void;
  onToggleClosed?: () => void;
}) {
  const needsHelp = listing.type === "szukam";

  return (
    <article className={`flex flex-col rounded-3xl ${listing.closed ? "opacity-75" : ""} border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-transform hover:-translate-y-1`}>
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
        {listing.closed && (
          <span className="mr-auto flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
            <Lock className="h-3 w-3" /> Zakończone
          </span>
        )}
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" /> {listing.time}
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-foreground">
        {listing.title}
      </h3>
      <p className="mt-1 text-sm font-medium text-muted-foreground">
        {listing.orgSlug ? (
          <Link href={`/organizacje/${listing.orgSlug}`} className="hover:text-primary hover:underline">
            {listing.author}
          </Link>
        ) : (
          listing.author
        )}
      </p>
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

      {listing.mine && onShowResponses && (
        <button
          onClick={onShowResponses}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
        >
          <Inbox className="h-4 w-4" /> Zgłoszenia ({listing.responseCount ?? 0})
          {!!listing.newCount && (
            <span className="rounded-full bg-card px-2 py-0.5 text-xs text-primary">{listing.newCount} nowe</span>
          )}
        </button>
      )}
      {listing.mine && (onEdit || onDelete || onToggleClosed) && (
        <div className={`mt-3 grid gap-2 ${onToggleClosed ? "grid-cols-3" : "grid-cols-2"}`}>
          {onEdit && (
            <button
              onClick={onEdit}
              className="flex items-center justify-center gap-2 rounded-2xl border border-border px-2 py-3 text-sm font-bold text-foreground transition-colors hover:bg-muted"
            >
              <Pencil className="h-4 w-4" /> Edytuj
            </button>
          )}
          {onToggleClosed && (
            <button
              onClick={onToggleClosed}
              title={listing.closed ? "Wznów ogłoszenie" : "Zakończ ogłoszenie — nie będzie przyjmować zgłoszeń"}
              className="flex items-center justify-center gap-2 rounded-2xl border border-border px-2 py-3 text-sm font-bold text-foreground transition-colors hover:bg-muted"
            >
              {listing.closed ? <RotateCcw className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
              {listing.closed ? "Wznów" : "Zakończ"}
            </button>
          )}
          {onDelete && (
            <button
              onClick={onDelete}
              className="flex items-center justify-center gap-2 rounded-2xl border border-destructive/40 px-2 py-3 text-sm font-bold text-destructive transition-colors hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4" /> Usuń
            </button>
          )}
        </div>
      )}
      {listing.mine || !onRespond ? null : listing.sample ? (
        <p className="mt-6 rounded-2xl bg-muted px-5 py-3.5 text-center text-xs font-semibold text-muted-foreground">
          Przykładowe ogłoszenie — nie przyjmuje zgłoszeń
        </p>
      ) : listing.responded ? (
        <div className={listing.decisionUnseen ? "mt-5 [&>*:last-child]:mt-2" : undefined}>
          {listing.decisionUnseen && (
            <span className="inline-block rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
              Nowa odpowiedź
            </span>
          )}
        {listing.myResponseStatus === "przyjete" ? (
          <div className="mt-6 rounded-2xl bg-primary/12 px-5 py-3.5 text-center text-sm font-bold text-primary">
            <p className="flex items-center justify-center gap-2">
              <Check className="h-4 w-4" /> Zgłoszenie przyjęte
            </p>
            {listing.contactEmail && (
              <a href={`mailto:${listing.contactEmail}`} className="mt-1 block text-xs font-semibold underline underline-offset-4">
                Napisz: {listing.contactEmail}
              </a>
            )}
          </div>
        ) : listing.myResponseStatus === "odrzucone" ? (
          <p className="mt-6 rounded-2xl bg-muted px-5 py-3.5 text-center text-sm font-bold text-muted-foreground">
            Autor wybrał inną osobę
          </p>
        ) : (
          <p className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-muted px-5 py-3.5 text-sm font-bold text-muted-foreground">
            <Check className="h-4 w-4" /> Zgłoszenie wysłane — czeka na odpowiedź
          </p>
        )}
        </div>
      ) : listing.closed ? (
        <p className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-muted px-5 py-3.5 text-center text-sm font-bold text-muted-foreground">
          <Lock className="h-4 w-4" /> Ogłoszenie zakończone
        </p>
      ) : needsHelp ? (
        <button
          onClick={onRespond} className={`mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.02] active:scale-[0.98]`}>
          <HandHeart className="h-4 w-4" /> Pomagam
        </button>
      ) : (
        <button
          onClick={onRespond}
          className={`mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-primary bg-transparent px-5 py-3.5 text-sm font-bold text-primary transition-colors hover:bg-primary/8`}>
          <MessageCircle className="h-4 w-4" /> Skontaktuj się
        </button>
      )}
    </article>
  );
}
