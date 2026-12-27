import { CITIES, cityPath, matchCities } from "./cities";
import { CORRIDORS, matchCorridors } from "./corridors";
import { matchServices, SERVICES } from "./services";
import { searchShops, shopCityPath } from "./shops";

export type SearchHit = {
  href: string;
  title: string;
  detail: string;
  kind: "city" | "corridor" | "service" | "guide" | "shop";
};

export function searchDirectory(query: string): SearchHit[] {
  const q = query.trim();
  if (!q) return [];

  const hits: SearchHit[] = [];

  for (const corridor of matchCorridors(q)) {
    hits.push({
      href: `/corridors/${corridor.slug}`,
      title: `${corridor.name} roadside diesel`,
      detail: corridor.region,
      kind: "corridor",
    });
  }

  for (const city of matchCities(q).slice(0, 12)) {
    hits.push({
      href: cityPath(city),
      title: `${city.name}, ${city.state.toUpperCase()}`,
      detail: city.corridors.map((slug) => slug.toUpperCase().replace("I-", "I-")).join(" · "),
      kind: "city",
    });
  }

  for (const service of matchServices(q)) {
    hits.push({
      href: `/?service=${service.slug}#shops`,
      title: service.name,
      detail: service.short,
      kind: "service",
    });
  }

  for (const shop of searchShops(q).slice(0, 8)) {
    hits.push({
      href: shopCityPath(shop),
      title: shop.name,
      detail: `${shop.city}, ${shop.state} · ${shop.phone}`,
      kind: "shop",
    });
  }

  const lower = q.toLowerCase();
  if (hits.length === 0) {
    const fuzzyCity = CITIES.find(
      (city) =>
        city.name.toLowerCase().startsWith(lower) ||
        `${city.name}, ${city.state}`.toLowerCase().includes(lower),
    );
    if (fuzzyCity) {
      hits.push({
        href: cityPath(fuzzyCity),
        title: `${fuzzyCity.name}, ${fuzzyCity.state.toUpperCase()}`,
        detail: fuzzyCity.freightContext.slice(0, 90) + "…",
        kind: "city",
      });
    }
    const fuzzyCorridor = CORRIDORS.find((corridor) =>
      corridor.name.toLowerCase().includes(lower.replace(/\s/g, "")),
    );
    if (fuzzyCorridor) {
      hits.push({
        href: `/corridors/${fuzzyCorridor.slug}`,
        title: `${fuzzyCorridor.name} roadside diesel`,
        detail: fuzzyCorridor.region,
        kind: "corridor",
      });
    }
    const fuzzyService = SERVICES.find((service) => service.name.toLowerCase().includes(lower));
    if (fuzzyService) {
      hits.push({
        href: `/?service=${fuzzyService.slug}#cities`,
        title: fuzzyService.name,
        detail: fuzzyService.short,
        kind: "service",
      });
    }
  }

  return hits.slice(0, 20);
}
