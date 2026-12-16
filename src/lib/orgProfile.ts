export type OrgProfile = {
  name: string;
  city: string;
  description: string;
  needs: string[];
};

export const DEFAULT_PROFILE: OrgProfile = {
  name: "Moja organizacja",
  city: "Warszawa",
  description: "",
  needs: [],
};

export async function loadProfile(): Promise<OrgProfile | null> {
  const r = await fetch("/api/profile");
  return r.ok ? r.json() : null;
}

export async function saveProfile(p: OrgProfile): Promise<OrgProfile | null> {
  const r = await fetch("/api/profile", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(p),
  });
  return r.ok ? r.json() : null;
}
