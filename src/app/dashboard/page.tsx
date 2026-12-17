"use client";

import { useEffect, useState } from "react";
import { AuthView } from "@/components/niewidzialni/AuthView";
import { Dashboard } from "@/components/niewidzialni/Dashboard";
import type { Role } from "@/components/niewidzialni/data";

export default function Home() {
  const [role, setRole] = useState<Role | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    fetch("/api/me")
      .then((r) => r.json())
      .then((d) => setRole(d.user?.role ?? null))
      .catch(() => {})
      .finally(() => setChecked(true));
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setRole(null);
  };

  if (!checked) return null;
  if (role) return <Dashboard onLogout={handleLogout} role={role} />;
  return <AuthView onLogin={setRole} />;
}
