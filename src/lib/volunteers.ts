import { CATEGORIES } from "@/components/niewidzialni/data";

/** Zamienia wpisane przy rejestracji umiejętności („it, transport”) na znane kategorie. */
export function matchCategories(text: string): string[] {
  const words = text.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  return CATEGORIES.filter((c) => words.includes(c.toLowerCase()));
}

export type VolunteerProfile = { name: string; city: string; about: string; skills: string[] };
