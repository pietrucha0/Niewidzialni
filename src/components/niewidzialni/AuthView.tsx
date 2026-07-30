"use client";

import { useState } from "react";
import Link from "next/link"
import { HeartHandshake, Building2, Mail, Lock, MapPin, Sparkles, ArrowLeft } from "lucide-react";
import type { Role } from "./data";

export function AuthView({ onLogin }: { onLogin: (role: Role) => void }) {
  const [role, setRole] = useState<Role>("wolontariusz");
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Wróć na stronę główną
        </Link>

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-primary text-primary-foreground shadow-[var(--shadow-soft)]">
            <HeartHandshake className="h-7 w-7" />
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-foreground">
            Niewidzialni
          </h1>
          <p className="mt-2 text-muted-foreground">
            Łączymy ludzi dobrej woli z organizacjami, które potrzebują wsparcia.
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-muted p-1.5">
            <button
              onClick={() => setRole("wolontariusz")}
              className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition-all ${
                role === "wolontariusz"
                  ? "bg-card text-foreground shadow-[var(--shadow-card)]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <HeartHandshake className="h-4 w-4" /> Jestem Wolontariuszem
            </button>
            <button
              onClick={() => setRole("organizacja")}
              className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition-all ${
                role === "organizacja"
                  ? "bg-card text-foreground shadow-[var(--shadow-card)]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Building2 className="h-4 w-4" /> Reprezentuję Organizację
            </button>
          </div>

          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              onLogin(role);
            }}
          >
            <Field icon={<Mail className="h-4 w-4" />} label="Email">
              <input
                type="email"
                                placeholder="twoj@email.pl"
                className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </Field>
            <Field icon={<Lock className="h-4 w-4" />} label="Hasło">
              <input
                type="password"
                                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </Field>

            {mode === "register" && (
              <>
                <Field icon={<MapPin className="h-4 w-4" />} label="Miasto">
                  <input
                    placeholder="np. Warszawa"
                    className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                  />
                </Field>
                <Field
                  icon={<Sparkles className="h-4 w-4" />}
                  label={role === "organizacja" ? "Czego potrzebujecie" : "Umiejętności"}
                >
                  <input
                    placeholder="np. hydraulika, IT, transport"
                    className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                  />
                </Field>
              </>
            )}

            <p className="rounded-2xl bg-muted/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              {role === "organizacja"
                ? "Jako zarejestrowana organizacja możesz dodawać ogłoszenia z prośbą o pomoc oraz odpowiadać na oferty wolontariuszy."
                : "Jako wolontariusz możesz oferować swoją pomoc i zgłaszać się do ogłoszeń organizacji. Ogłoszenia typu „Szukam pomocy” mogą dodawać wyłącznie organizacje."}
            </p>

            <button
              type="submit"
              className="mt-2 w-full rounded-2xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.01] active:scale-[0.99]"
            >
              {mode === "login" ? "Zaloguj się" : "Zarejestruj się"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {mode === "login" ? "Nie masz jeszcze konta?" : "Masz już konto?"}{" "}
            <button
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              {mode === "login" ? "Zarejestruj się" : "Zaloguj się"}
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}

function Field({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block rounded-2xl border border-border bg-muted/50 px-4 py-3 transition-colors focus-within:border-primary focus-within:bg-card">
      <span className="mb-1 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
        {icon} {label}
      </span>
      {children}
    </label>
  );
}