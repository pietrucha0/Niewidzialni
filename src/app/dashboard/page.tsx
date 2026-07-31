"use client";

import { useState } from "react";
import { AuthView } from "@/components/niewidzialni/AuthView";
import { Dashboard } from "@/components/niewidzialni/Dashboard";
import type { Role } from "@/components/niewidzialni/data";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<Role>("wolontariusz");

  const handleLogin = (role: Role) => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // Jeśli użytkownik jest zalogowany, pokaż panel główny (Dashboard)
  if (isLoggedIn) {
    return <Dashboard onLogout={handleLogout} role={userRole} />;
  }

  // W przeciwnym razie pokaż ekran logowania/rejestracji
  return <AuthView onLogin={handleLogin} />;
}