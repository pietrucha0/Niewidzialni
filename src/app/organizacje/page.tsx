import Link from "next/link";
import { ArrowLeft, Building2, MapPin } from "lucide-react";
import { allOrganizations } from "@/lib/orgs";

export const dynamic = "force-dynamic";

export const metadata = { title: "Organizacje — Niewidzialni" };

export default function OrganizationsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" /> Strona główna
      </Link>
      <h1 className="font-display text-3xl font-extrabold text-foreground">Organizacje</h1>
      <p className="mt-2 text-muted-foreground">
        Organizacje, które szukają wsparcia wolontariuszy.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {allOrganizations().map((o) => (
          <Link
            key={o.slug}
            href={`/organizacje/${o.slug}`}
            className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-transform hover:-translate-y-1"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/12 text-primary">
              <Building2 className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-display text-lg font-bold text-foreground">{o.name}</h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" /> {o.city}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{o.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
