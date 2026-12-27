export const SITE_NAME = "MobileDieselFinder";
export const SITE_DOMAIN = "MobileDieselFinder.com";
export const DEFAULT_SITE_URL = "https://mobiledieselfinder.com";
export const SITE_TAGLINE =
  "24/7 mobile diesel and roadside semi repair directory for stranded drivers, owner-operators, and fleet dispatch.";

function normalizeSiteUrl(value: string): string {
  return value.trim().replace(/\/+$/, "");
}

export const SITE_URL = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL,
);

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
