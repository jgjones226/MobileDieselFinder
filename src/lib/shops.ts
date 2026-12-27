import verifiedShops from "@/data/verified-shops.json";
import { cityPath, getCity } from "./cities";
import { SERVICES, type Service } from "./services";

export type VerifiedShop = {
  name: string;
  city: string;
  state: string;
  city_slug: string;
  state_slug: string;
  corridors: string[];
  phone: string;
  website: string;
  hours: string;
  services: string[];
  coverage_note: string;
  source_url: string;
};

export const VERIFIED_SHOPS = verifiedShops as VerifiedShop[];

export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return `tel:${digits}`;
}

export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function shopCityPath(shop: VerifiedShop): string {
  const city = getCity(shop.state_slug, shop.city_slug);
  return city ? cityPath(city) : `/locations/${shop.state_slug}/${shop.city_slug}`;
}

export function shopsForCity(stateSlug: string, citySlug: string): VerifiedShop[] {
  return VERIFIED_SHOPS.filter(
    (shop) => shop.state_slug === stateSlug && shop.city_slug === citySlug,
  );
}

export function shopsForCorridor(corridorSlug: string): VerifiedShop[] {
  return VERIFIED_SHOPS.filter((shop) => shop.corridors.includes(corridorSlug));
}

export function shopCountForCity(stateSlug: string, citySlug: string): number {
  return shopsForCity(stateSlug, citySlug).length;
}

export function shopCountForCorridor(corridorSlug: string): number {
  return shopsForCorridor(corridorSlug).length;
}

function serviceNeedles(service: Service): string[] {
  return [service.name, service.slug.replace(/-/g, " "), ...service.keywords].map((item) =>
    item.toLowerCase(),
  );
}

export function shopMatchesService(shop: VerifiedShop, service: Service): boolean {
  const hay = shop.services.join(" ").toLowerCase();
  return serviceNeedles(service).some((needle) => hay.includes(needle));
}

export function shopMatchesQuery(shop: VerifiedShop, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return false;
  const hay = [
    shop.name,
    shop.city,
    shop.state,
    shop.city_slug,
    shop.state_slug,
    shop.coverage_note,
    shop.phone,
    ...shop.corridors,
    ...shop.services,
  ]
    .join(" ")
    .toLowerCase();
  if (hay.includes(q)) return true;
  const compact = q.replace(/[\s-]/g, "");
  if (shop.corridors.some((slug) => slug.replace("-", "").includes(compact) || compact.includes(slug.replace("-", "")))) {
    return true;
  }
  return SERVICES.some(
    (service) =>
      (service.name.toLowerCase().includes(q) ||
        service.keywords.some((keyword) => q.includes(keyword) || keyword.includes(q))) &&
      shopMatchesService(shop, service),
  );
}

export function searchShops(query: string, serviceSlug?: string): VerifiedShop[] {
  const service = SERVICES.find((item) => item.slug === serviceSlug);
  return VERIFIED_SHOPS.filter((shop) => {
    if (service && !shopMatchesService(shop, service)) return false;
    if (!query.trim()) return Boolean(service);
    return shopMatchesQuery(shop, query);
  });
}
