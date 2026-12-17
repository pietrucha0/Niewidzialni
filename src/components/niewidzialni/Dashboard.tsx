"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Bell, Building2, HeartHandshake, Settings, LogOut, Plus, User, Filter, Search, X } from "lucide-react";
import { CATEGORIES, CITIES, type Listing, type Role } from "./data";
import { TaskCard } from "./TaskCard";
import { AddListingModal } from "./AddListingModal";
import { RespondModal, ResponsesModal } from "./ResponseModals";

export function Dashboard({ role, onLogout }: { role: Role; onLogout: () => void }) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Listing | null>(null);
  const [respondTo, setRespondTo] = useState<Listing | null>(null);
  const [viewResponses, setViewResponses] = useState<Listing | null>(null);
  const [unseen, setUnseen] = useState(0);

  const refresh = useCallback(() => {
    fetch("/api/listings")
      .then((r) => r.json())
      .then(setListings)
      .catch(() => {});
    fetch("/api/notifications")
      .then((r) => r.json())
      .then((d) => setUnseen(d.count ?? 0))
      .catch(() => {});
  }, []);

  useEffect(() => {
    refresh();
    const t = setInterval(refresh, 30000);
    return () => clearInterval(t);
  }, [refresh]);
  const [city, setCity] = useState("Wszystkie");
  const [category, setCategory] = useState("Wszystkie");
  const [type, setType] = useState("Wszystkie");
  const [view, setView] = useState<"all" | "mine" | "responded">("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () => ({
      all: listings.length,
      mine: listings.filter((l) => l.mine).length,
      responded: listings.filter((l) => l.responded).length,
    }),
    [listings],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("pl");
    return listings.filter(
      (l) =>
        (view === "all" || (view === "mine" ? l.mine : l.responded)) &&
        (!q ||
          [l.title, l.description, l.author].some((s) => s.toLocaleLowerCase("pl").includes(q))) &&
        (city === "Wszystkie" || l.city === city) &&
        (category === "Wszystkie" || l.category === category) &&
        (type === "Wszystkie" ||
          (type === "Szukają pomocy" ? l.type === "szukam" : l.type === "oferuje")),
    );
  }, [listings, city, category, type, view, query]);

  const filtersActive =
    query.trim() !== "" || city !== "Wszystkie" || category !== "Wszystkie" || type !== "Wszystkie";
  const clearFilters = () => {
    setQuery("");
    setCity("Wszystkie");
    setCategory("Wszystkie");
    setType("Wszystkie");
  };

  const emptyText =
    filtersActive
      ? "Brak ogłoszeń spełniających wybrane kryteria."
      : view === "mine"
        ? "Nie masz jeszcze żadnych ogłoszeń. Dodaj pierwsze przyciskiem powyżej."
        : view === "responded"
          ? "Nie zgłosiłeś(-aś) się jeszcze do żadnego ogłoszenia."
          : "Brak ogłoszeń.";

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="flex h-9 w-9 shrink-0 sm:h-10 sm:w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <HeartHandshake className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
              Niewidzialni
            </span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-3">
            {role === "organizacja" && (
              <Link
                href="/organizacje/moja"
                aria-label="Mój profil"
                className="flex h-9 items-center gap-2 whitespace-nowrap rounded-2xl bg-primary/12 px-2.5 text-sm font-semibold text-primary hover:bg-primary/20 sm:h-10 sm:px-3"
              >
                <User className="h-4 w-4 sm:hidden" />
                <span className="hidden sm:inline">Mój profil</span>
              </Link>
            )}
            <span
              title={unseen ? `Nowe zgłoszenia: ${unseen}` : "Brak nowych zgłoszeń"}
              aria-label={`Nowe zgłoszenia: ${unseen}`}
              className="relative flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground sm:h-10 sm:w-10"
            >
              <Bell className="h-5 w-5" />
              {unseen > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-primary-foreground">
                  {unseen}
                </span>
              )}
            </span>
            <Link
              href="/organizacje"
              aria-label="Organizacje"
              className="flex h-9 items-center gap-2 whitespace-nowrap rounded-2xl px-2.5 text-sm font-semibold text-foreground hover:bg-muted sm:h-10 sm:px-3"
            >
              <Building2 className="h-4 w-4 sm:hidden" />
              <span className="hidden sm:inline">Organizacje</span>
            </Link>
            <span className="hidden rounded-full bg-muted px-3 py-1.5 text-xs font-semibold text-muted-foreground md:inline">
              {role === "organizacja" ? "Organizacja" : "Wolontariusz"}
            </span>
            <Link
              href="/konto"
              aria-label="Konto"
              title="Konto"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground sm:h-10 sm:w-10"
            >
              <Settings className="h-5 w-5" />
            </Link>
            <button
              onClick={onLogout}
              aria-label="Wyloguj"
              className="flex h-9 items-center gap-2 whitespace-nowrap rounded-2xl border border-border px-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted sm:h-10 sm:px-4"
            >
              <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Wyloguj</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <section className="rounded-3xl border border-border bg-[image:var(--gradient-warm)] p-8 shadow-[var(--shadow-soft)]">
          <h1 className="font-display text-2xl font-extrabold text-primary-foreground sm:text-3xl">
            Razem możemy więcej
          </h1>
          <p className="mt-2 max-w-lg text-sm text-primary-foreground/90">
            {role === "organizacja"
              ? "Dodaj ogłoszenie z prośbą o pomoc i znajdź wolontariuszy w swojej okolicy."
              : "Zaoferuj swoją pomoc lub zgłoś się do ogłoszenia organizacji, która Cię potrzebuje."}
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="mt-6 flex items-center gap-2 rounded-2xl bg-card px-6 py-3.5 text-sm font-bold text-foreground shadow-[var(--shadow-card)] transition-transform hover:scale-[1.02]"
          >
            <Plus className="h-4 w-4 text-primary" /> Dodaj ogłoszenie
          </button>
        </section>

        <section className="mt-8 rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-end gap-4">
            <span className="flex items-center gap-2 pb-3 text-sm font-semibold text-muted-foreground">
              <Filter className="h-4 w-4 text-primary" /> Filtry
            </span>
            <label className="flex min-w-[200px] flex-1 flex-col gap-1.5 text-xs font-semibold text-muted-foreground">
              Szukaj
              <span className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tytuł, opis lub autor"
                  className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm font-medium text-foreground outline-none focus:border-primary"
                />
              </span>
            </label>
            <Select label="Miasto" value={city} onChange={setCity} options={CITIES} />
            <Select
              label="Kategoria"
              value={category}
              onChange={setCategory}
              options={CATEGORIES}
            />
            <Select
              label="Typ ogłoszenia"
              value={type}
              onChange={setType}
              options={["Szukają pomocy", "Oferują pomoc"]}
            />
            {filtersActive && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 pb-3 text-sm font-semibold text-primary hover:underline"
              >
                <X className="h-4 w-4" /> Wyczyść
              </button>
            )}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-foreground">
            Tablica ogłoszeń
            <span className="ml-2 text-sm font-medium text-muted-foreground">
              ({filtered.length})
            </span>
          </h2>
          <div role="tablist" aria-label="Widok" className="flex rounded-2xl bg-muted p-1">
            {(
              [
                ["all", "Wszystkie"],
                ["mine", "Moje ogłoszenia"],
                ["responded", "Moje zgłoszenia"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={view === key}
                onClick={() => setView(key)}
                className={`whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 sm:text-sm ${
                  view === key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label} <span className="text-muted-foreground">{counts[key]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((l) => (
            <TaskCard
              key={l.id}
              listing={l}
              onEdit={() => setEditing(l)}
              onRespond={() => setRespondTo(l)}
              onShowResponses={() => setViewResponses(l)}
              onDelete={async () => {
                if (!confirm("Usunąć to ogłoszenie? Tej operacji nie można cofnąć.")) return;
                const res = await fetch(`/api/listings/${l.id}`, { method: "DELETE" });
                if (res.ok) setListings((prev) => prev.filter((x) => x.id !== l.id));
                else alert("Nie udało się usunąć ogłoszenia.");
              }}
            />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            {emptyText}
          </p>
        )}
      </main>

      {respondTo && (
        <RespondModal
          listing={respondTo}
          onClose={() => setRespondTo(null)}
          onSent={() => {
            setListings((prev) => prev.map((x) => (x.id === respondTo.id ? { ...x, responded: true } : x)));
            setRespondTo(null);
          }}
        />
      )}
      {viewResponses && <ResponsesModal listing={viewResponses} onClose={() => setViewResponses(null)} onSeen={refresh} />}

      {editing && (
        <AddListingModal
          role={role}
          initial={editing}
          onClose={() => setEditing(null)}
          onCreate={async (data) => {
            const res = await fetch(`/api/listings/${editing.id}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(data),
            });
            if (res.ok) {
              const updated: Listing = await res.json();
              setListings((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
              setEditing(null);
            } else {
              const err = await res.json().catch(() => null);
              alert(err?.error ?? "Nie udało się zapisać zmian.");
            }
          }}
        />
      )}

      {modalOpen && (
        <AddListingModal
          role={role}
          onClose={() => setModalOpen(false)}
          onCreate={async (data) => {
            const res = await fetch("/api/listings", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(data),
            });
            if (res.ok) {
              const created: Listing = await res.json();
              setListings((prev) => [created, ...prev]);
              setModalOpen(false);
            } else {
              const err = await res.json().catch(() => null);
              alert(err?.error ?? "Nie udało się dodać ogłoszenia.");
            }
          }}
        />
      )}
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="min-w-[10rem] flex-1">
      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm font-medium text-foreground outline-none focus:border-primary"
      >
        <option>Wszystkie</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}