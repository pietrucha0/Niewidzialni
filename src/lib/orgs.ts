import { db } from "./db";
import { ORGANIZATIONS, type Organization } from "@/components/niewidzialni/data";

export function allOrganizations(): Organization[] {
  const rows = db
    .prepare("SELECT user_id, name, city, description, needs FROM org_profiles")
    .all() as { user_id: number; name: string; city: string; description: string; needs: string }[];
  const registered = rows.map((r) => ({
    slug: `org-${r.user_id}`,
    name: r.name,
    city: r.city,
    description: r.description,
    needs: JSON.parse(r.needs) as string[],
  }));
  return [...ORGANIZATIONS, ...registered];
}
