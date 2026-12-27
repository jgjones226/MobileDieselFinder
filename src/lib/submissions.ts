import { sql } from "./db";
import { SERVICES } from "./services";

export type ListingTier = "free" | "featured";

export type ShopSubmissionInput = {
  shopName: string;
  contactName: string;
  phone: string;
  email: string;
  coverage: string;
  services: string[];
  listingTier: ListingTier;
  notes: string;
};

export type ShopSubmission = ShopSubmissionInput & {
  id: number;
  createdAt: string;
  status: string;
};

const PHONE_RE = /^[+]?[\d\s().-]{10,20}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICE_SLUGS = new Set(SERVICES.map((service) => service.slug));

export function validateSubmission(body: unknown): { ok: true; value: ShopSubmissionInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid submission." };
  const data = body as Record<string, unknown>;
  const shopName = String(data.shopName ?? "").trim();
  const contactName = String(data.contactName ?? "").trim();
  const phone = String(data.phone ?? "").trim();
  const email = String(data.email ?? "").trim();
  const coverage = String(data.coverage ?? "").trim();
  const notes = String(data.notes ?? "").trim();
  const listingTier = data.listingTier === "featured" ? "featured" : data.listingTier === "free" ? "free" : null;
  const services = Array.isArray(data.services)
    ? data.services.map((item) => String(item)).filter((slug) => SERVICE_SLUGS.has(slug))
    : [];

  if (shopName.length < 2 || shopName.length > 120) return { ok: false, error: "Enter a shop name." };
  if (contactName.length < 2 || contactName.length > 80) return { ok: false, error: "Enter a contact name." };
  if (!PHONE_RE.test(phone)) return { ok: false, error: "Enter a valid 24/7 phone number." };
  if (!EMAIL_RE.test(email) || email.length > 120) return { ok: false, error: "Enter a valid email." };
  if (coverage.length < 3 || coverage.length > 240) return { ok: false, error: "Describe coverage radius or interstates." };
  if (services.length === 0) return { ok: false, error: "Select at least one service." };
  if (!listingTier) return { ok: false, error: "Choose a listing type." };
  if (notes.length > 1000) return { ok: false, error: "Notes are too long." };

  return {
    ok: true,
    value: { shopName, contactName, phone, email, coverage, services, listingTier, notes },
  };
}

export async function insertSubmission(input: ShopSubmissionInput): Promise<number> {
  const rows = await sql<{ id: number }>(
    `insert into shop_submissions
      (shop_name, contact_name, phone, email, coverage, services, listing_tier, notes)
     values ($1, $2, $3, $4, $5, $6, $7, $8)
     returning id`,
    [
      input.shopName,
      input.contactName,
      input.phone,
      input.email,
      input.coverage,
      input.services,
      input.listingTier,
      input.notes,
    ],
  );
  return rows[0]?.id ?? 0;
}

export async function listSubmissions(): Promise<ShopSubmission[]> {
  const rows = await sql<{
    id: number;
    created_at: string | Date;
    shop_name: string;
    contact_name: string;
    phone: string;
    email: string;
    coverage: string;
    services: string[] | string;
    listing_tier: ListingTier;
    notes: string;
    status: string;
  }>(
    `select id, created_at, shop_name, contact_name, phone, email, coverage, services, listing_tier, notes, status
     from shop_submissions
     order by created_at desc
     limit 200`,
  );

  return rows.map((row) => ({
    id: row.id,
    createdAt: new Date(row.created_at).toISOString(),
    shopName: row.shop_name,
    contactName: row.contact_name,
    phone: row.phone,
    email: row.email,
    coverage: row.coverage,
    services: parseServices(row.services),
    listingTier: row.listing_tier,
    notes: row.notes,
    status: row.status,
  }));
}

function parseServices(value: string[] | string): string[] {
  if (Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? parsed.map((item) => String(item)) : [];
  } catch {
    return [];
  }
}
