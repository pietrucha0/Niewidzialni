import { db } from "./db";
import { MOCK_LISTINGS, ORGANIZATIONS, type Listing, type ResponseStatus } from "@/components/niewidzialni/data";

type Row = {
  id: number; user_id: number | null; type: Listing["type"]; title: string; author: string;
  city: string; category: string; description: string; created_at: number; closed: number; org_user: number | null;
  resp_count: number; new_count: number; responded: number;
  my_status: ResponseStatus | null; my_status_seen: number | null; owner_email: string | null;
};

const HOUR = 3600_000;

// Jednorazowe zasilenie bazy przykładowymi ogłoszeniami.
function seed() {
  const { n } = db.prepare("SELECT COUNT(*) AS n FROM listings").get() as { n: number };
  if (n > 0) return;
  const ago = [2, 5, 24, 48, 72, 96];
  const ins = db.prepare(
    "INSERT INTO listings (type,title,author,city,category,description,created_at) VALUES (?,?,?,?,?,?,?)",
  );
  MOCK_LISTINGS.forEach((l, i) =>
    ins.run(l.type, l.title, l.author, l.city, l.category, l.description, Date.now() - ago[i] * HOUR),
  );
}

export function relativeTime(ts: number) {
  const h = Math.floor((Date.now() - ts) / HOUR);
  if (h < 1) return "przed chwilą";
  if (h < 24) return `${h} godz. temu`;
  const d = Math.floor(h / 24);
  return d === 1 ? "wczoraj" : `${d} dni temu`;
}

function toListing(r: Row, viewerId?: number): Listing {
  const staticOrg = ORGANIZATIONS.find((o) => o.name === r.author);
  return {
    id: r.id, type: r.type, title: r.title, author: r.author, city: r.city,
    category: r.category, description: r.description, time: relativeTime(r.created_at),
    responseCount: r.user_id !== null && r.user_id === viewerId ? r.resp_count : undefined,
    newCount: r.user_id !== null && r.user_id === viewerId ? r.new_count : undefined,
    responded: viewerId !== undefined && r.responded > 0,
    myResponseStatus: r.my_status ?? undefined,
    decisionUnseen: r.my_status_seen === 0,
    contactEmail: r.my_status === "przyjete" ? (r.owner_email ?? undefined) : undefined,
    sample: r.user_id === null,
    closed: r.closed === 1,
    mine: viewerId !== undefined && r.user_id === viewerId,
    orgSlug: r.org_user ? `org-${r.org_user}` : staticOrg?.slug,
  };
}

const SELECT = (viewer = -1) => `SELECT l.*,
  (SELECT u.id FROM users u WHERE u.id = l.user_id AND u.role = 'organizacja') AS org_user,
  (SELECT COUNT(*) FROM responses r WHERE r.listing_id = l.id) AS resp_count,
  (SELECT COUNT(*) FROM responses r WHERE r.listing_id = l.id AND r.seen = 0) AS new_count,
  (SELECT COUNT(*) FROM responses r WHERE r.listing_id = l.id AND r.user_id = ${Number(viewer)}) AS responded,
  (SELECT r.status FROM responses r WHERE r.listing_id = l.id AND r.user_id = ${Number(viewer)}) AS my_status,
  (SELECT r.status_seen FROM responses r WHERE r.listing_id = l.id AND r.user_id = ${Number(viewer)}) AS my_status_seen,
  (SELECT u.email FROM users u WHERE u.id = l.user_id) AS owner_email
  FROM listings l`;

export function listListings(viewerId?: number): Listing[] {
  seed();
  return (db.prepare(`${SELECT(viewerId)} ORDER BY l.created_at DESC, l.id DESC`).all() as Row[]).map((r) => toListing(r, viewerId));
}

export function listingsForOrg(slug: string, name: string): Listing[] {
  seed();
  const m = /^org-(\d+)$/.exec(slug);
  const rows = m
    ? db.prepare(`${SELECT()} WHERE l.user_id = ? ORDER BY l.created_at DESC`).all(Number(m[1]))
    : db.prepare(`${SELECT()} WHERE l.author = ? ORDER BY l.created_at DESC`).all(name);
  return (rows as Row[]).map(toListing);
}

export function createListing(
  userId: number,
  author: string,
  d: Pick<Listing, "type" | "title" | "city" | "category" | "description">,
): Listing {
  seed();
  const now = Date.now();
  const { lastInsertRowid } = db
    .prepare("INSERT INTO listings (user_id,type,title,author,city,category,description,created_at) VALUES (?,?,?,?,?,?,?,?)")
    .run(userId, d.type, d.title, author, d.city, d.category, d.description, now);
  return toListing(db.prepare(`${SELECT(userId)} WHERE l.id = ?`).get(Number(lastInsertRowid)) as Row, userId);
}

export function getListing(id: number, viewerId?: number): Listing | null {
  const r = db.prepare(`${SELECT(viewerId)} WHERE l.id = ?`).get(id) as Row | undefined;
  return r ? toListing(r, viewerId) : null;
}

/** Dane do strony głównej: najnowsze otwarte ogłoszenia i proste statystyki. */
export function landingData(limit = 3) {
  seed();
  const latest = (
    db.prepare(`${SELECT()} WHERE l.closed = 0 ORDER BY l.created_at DESC, l.id DESC LIMIT ?`).all(limit) as Row[]
  ).map((r) => toListing(r));
  const stats = db
    .prepare(
      `SELECT COUNT(*) AS open, COUNT(DISTINCT city) AS cities,
         SUM(type = 'szukam') AS needHelp FROM listings WHERE closed = 0`,
    )
    .get() as { open: number; cities: number; needHelp: number | null };
  return { latest, stats: { ...stats, needHelp: stats.needHelp ?? 0 } };
}
