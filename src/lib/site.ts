export const SITE_NAME = "MobileDieselFinder";
export const SITE_DOMAIN = "MobileDieselFinder.com";
export const SITE_URL = "https://mobiledieselfinder.com";
export const SITE_TAGLINE =
  "24/7 mobile diesel and roadside semi repair directory for stranded drivers, owner-operators, and fleet dispatch.";

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
