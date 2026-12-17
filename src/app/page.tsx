import type { Metadata } from "next";
import Link from "next/link";
import {
  HeartHandshake,
  Building2,
  Users,
  Search,
  MapPin,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Wrench,
  Laptop,
  Truck,
} from "lucide-react";
import { TaskCard } from "@/components/niewidzialni/TaskCard";
import { landingData } from "@/lib/listings";
import { allOrganizations } from "@/lib/orgs";
import { currentUser } from "@/lib/auth";

// Strona pokazuje aktualne ogłoszenia z bazy, więc renderujemy ją przy każdym żądaniu.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Niewidzialni — wolontariat i pomoc lokalna",
  description:
    "Niewidzialni łączą wolontariuszy z organizacjami społecznymi. Organizacje proszą o pomoc, wolontariusze oferują swój czas i umiejętności.",
  openGraph: {
    title: "Niewidzialni — wolontariat i pomoc lokalna",
    description:
      "Platforma, która łączy ludzi dobrej woli z organizacjami potrzebującymi wsparcia.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const STEPS = [
  {
    icon: Building2,
    title: "Organizacja zgłasza potrzebę",
    text: "Fundacja, stowarzyszenie czy świetlica opisuje, jakiej pomocy potrzebuje — od naprawy rur po stronę internetową.",
  },
  {
    icon: Users,
    title: "Wolontariusz oferuje wsparcie",
    text: "Osoby chętne do pomocy dodają ogłoszenia z tym, co potrafią i w jakim mieście mogą działać.",
  },
  {
    icon: HeartHandshake,
    title: "Kontakt jednym kliknięciem",
    text: "Wystarczy kliknąć „Pomagam” albo „Skontaktuj się”, aby połączyć potrzebę z realną pomocą.",
  },
];

const CATEGORIES = [
  { icon: Wrench, label: "Hydraulika i naprawy" },
  { icon: Laptop, label: "IT i strony www" },
  { icon: Truck, label: "Transport" },
  { icon: Sparkles, label: "Edukacja i korepetycje" },
];

export default async function Landing() {
  const user = await currentUser();
  const { latest, stats } = landingData();
  const orgCount = allOrganizations().length;
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <HeartHandshake className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-foreground">
              Niewidzialni
            </span>
          </div>
          <nav className="flex items-center gap-2">
            <a
              href="#jak-to-dziala"
              className="hidden rounded-2xl px-4 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              Jak to działa
            </a>
            <Link
              href="/organizacje"
              className="hidden rounded-2xl px-4 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              Organizacje
            </Link>
            <Link
              href="/dashboard"
              className="rounded-2xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.03]"
            >
              {user ? "Przejdź do panelu" : "Zaloguj się"}
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/12 px-4 py-2 text-xs font-bold text-primary">
                <Sparkles className="h-4 w-4" /> Społeczność, która pomaga
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
                Niewidzialni — bo pomoc nie zawsze widać
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Łączymy organizacje społeczne, które potrzebują wsparcia, z wolontariuszami,
                którzy chcą podzielić się swoim czasem i umiejętnościami. Za darmo, lokalnie i
                bez zbędnych formalności.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 rounded-2xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.02]"
                >
                  {user ? "Przejdź do tablicy" : "Dołącz do nas"} <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#jak-to-dziala"
                  className="rounded-2xl border-2 border-primary px-6 py-4 text-base font-bold text-primary transition-colors hover:bg-primary/8"
                >
                  Dowiedz się więcej
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" /> Bezpłatnie dla organizacji
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" /> Pomoc w Twoim mieście
                </span>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-[image:var(--gradient-warm)] p-8 shadow-[var(--shadow-soft)]">
              <p className="font-display text-2xl font-extrabold text-primary-foreground">
                Kto może dodać jakie ogłoszenie?
              </p>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]">
                  <p className="flex items-center gap-2 font-bold text-foreground">
                    <Building2 className="h-5 w-5 text-primary" /> Organizacje
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Tylko zarejestrowane organizacje mogą publikować ogłoszenia „Szukam pomocy”.
                    Dzięki temu prośby o wsparcie są wiarygodne.
                  </p>
                </div>
                <div className="rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]">
                  <p className="flex items-center gap-2 font-bold text-foreground">
                    <Users className="h-5 w-5 text-primary" /> Wolontariusze
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Wolontariusze dodają ogłoszenia „Oferuję pomoc” i zgłaszają się do potrzeb
                    organizacji jednym kliknięciem.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="jak-to-dziala" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
            Jak to działa?
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Trzy proste kroki dzielą potrzebę od realnej pomocy.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div
                key={s.title}
                className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/12 text-primary">
                  <s.icon className="h-6 w-6" />
                </span>
                <p className="mt-4 text-xs font-bold text-primary">KROK {i + 1}</p>
                <h3 className="mt-1 font-display text-lg font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-card)]">
            <h2 className="font-display text-2xl font-extrabold text-foreground">
              W czym najczęściej pomagamy
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CATEGORIES.map((c) => (
                <div
                  key={c.label}
                  className="flex items-center gap-3 rounded-2xl bg-muted/60 px-4 py-4"
                >
                  <c.icon className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-semibold text-foreground">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground">
                Aktualne ogłoszenia
              </h2>
              <p className="mt-3 text-muted-foreground">Najnowsze prośby i oferty pomocy z tablicy.</p>
            </div>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              Zobacz wszystkie <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["Aktywne ogłoszenia", stats.open],
              ["Prośby o pomoc", stats.needHelp],
              ["Organizacje", orgCount],
              ["Miasta", stats.cities],
            ].map(([label, value]) => (
              <div key={label} className="rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-display text-3xl font-extrabold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
          {latest.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((l) => (
                <TaskCard key={l.id} listing={l} />
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-muted-foreground">Na razie nie ma aktywnych ogłoszeń.</p>
          )}
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-20">
          <div className="rounded-3xl bg-[image:var(--gradient-warm)] p-10 text-center shadow-[var(--shadow-soft)]">
            <Search className="mx-auto h-8 w-8 text-primary-foreground" />
            <h2 className="mt-4 font-display text-3xl font-extrabold text-primary-foreground">
              Zacznij pomagać już dziś
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/90">
              {user
                ? "Sprawdź nowe ogłoszenia w swoim mieście i zgłoś się tam, gdzie możesz pomóc."
                : "Załóż konto jako wolontariusz lub organizacja i dołącz do tablicy ogłoszeń w swoim mieście."}
            </p>
            <Link
              href="/dashboard"
              className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-card px-7 py-4 text-base font-bold text-foreground shadow-[var(--shadow-card)] transition-transform hover:scale-[1.02]"
            >
              {user ? "Przejdź do tablicy" : "Załóż konto"} <ArrowRight className="h-4 w-4 text-primary" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 text-center">
          <span className="font-display text-lg font-extrabold text-foreground">
            Niewidzialni
          </span>
          <p className="text-sm text-muted-foreground">
            Społeczność wolontariuszy i organizacji. Pomagamy tam, gdzie tego nie widać.
          </p>
        </div>
      </footer>
    </div>
  );
}
