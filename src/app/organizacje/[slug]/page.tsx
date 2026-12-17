import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, MapPin } from "lucide-react";
import { allOrganizations } from "@/lib/orgs";
import { listingsForOrg } from "@/lib/listings";
import { TaskCard } from "@/components/niewidzialni/TaskCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const org = allOrganizations().find((o) => o.slug === slug);
  return { title: org?.name ?? "Nie znaleziono organizacji", description: org?.description };
}

export default async function OrganizationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const org = allOrganizations().find((o) => o.slug === slug);
  if (!org) notFound();
  const listings = listingsForOrg(slug, org.name);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/organizacje"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" /> Wszystkie organizacje
      </Link>
      <section className="rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-card)]">
        <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-primary text-primary-foreground">
          <Building2 className="h-7 w-7" />
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-foreground">{org.name}</h1>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" /> {org.city}
        </p>
        <p className="mt-4 max-w-2xl text-muted-foreground">{org.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {org.needs.map((n) => (
            <span key={n} className="rounded-full bg-muted px-3 py-1.5 text-xs font-semibold">
              {n}
            </span>
          ))}
        </div>
      </section>
      <h2 className="mt-10 font-display text-xl font-bold text-foreground">
        Ogłoszenia ({listings.length})
      </h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((l) => (
          <TaskCard key={l.id} listing={l} />
        ))}
      </div>
    </main>
  );
}
