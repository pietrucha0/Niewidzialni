"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Building2, MapPin, Pencil } from "lucide-react";
import { DEFAULT_PROFILE, loadProfile, saveProfile, type OrgProfile } from "@/lib/orgProfile";
import { EditProfileModal } from "@/components/niewidzialni/EditProfileModal";

export default function MyOrganizationPage() {
  const [profile, setProfile] = useState<OrgProfile>(DEFAULT_PROFILE);
  const [editing, setEditing] = useState(false);
  const [state, setState] = useState<"loading" | "ok" | "denied">("loading");
  useEffect(() => {
    loadProfile().then((p) => {
      if (p) {
        setProfile(p);
        setState("ok");
      } else setState("denied");
    });
  }, []);

  if (state === "loading") return null;
  if (state === "denied")
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="text-muted-foreground">Zaloguj się jako organizacja, aby edytować profil.</p>
        <Link href="/dashboard" className="mt-4 inline-block font-semibold text-primary hover:underline">
          Przejdź do logowania
        </Link>
      </main>
    );

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/dashboard"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" /> Panel
      </Link>
      <section className="rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-card)]">
        <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-primary text-primary-foreground">
          <Building2 className="h-7 w-7" />
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-foreground">
          {profile.name}
        </h1>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-primary" /> {profile.city}
        </p>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          {profile.description || "Dodaj opis swojej organizacji."}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {profile.needs.map((n) => (
            <span key={n} className="rounded-full bg-muted px-3 py-1.5 text-xs font-semibold">
              {n}
            </span>
          ))}
        </div>
        <button
          onClick={() => setEditing(true)}
          className="mt-6 flex items-center gap-2 rounded-2xl border-2 border-primary px-5 py-2.5 text-sm font-bold text-primary hover:bg-primary/8"
        >
          <Pencil className="h-4 w-4" /> Edytuj profil
        </button>
      </section>
      {editing && (
        <EditProfileModal
          profile={profile}
          onClose={() => setEditing(false)}
          onSave={async (p) => {
            const saved = await saveProfile(p);
            if (saved) setProfile(saved);
            setEditing(false);
          }}
        />
      )}
    </main>
  );
}
