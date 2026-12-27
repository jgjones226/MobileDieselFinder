import { describe, expect, it } from "vitest";
import { CITIES, getCityByKey } from "./cities";
import { CORRIDORS } from "./corridors";
import { GUIDES } from "./guides";
import { searchDirectory } from "./search";
import { SERVICES } from "./services";
import { shopsForCity, shopsForCorridor, VERIFIED_SHOPS } from "./shops";
import { validateSubmission } from "./submissions";
import sourceShops from "../data/verified-shops.json";

const PHONE_RE = /(?:\+?1[-.\s]?)?(?:\(?\d{3}\)?[-.\s]?)\d{3}[-.\s]?\d{4}/;

describe("directory data integrity", () => {
  it("covers the ten freight corridors and 50+ hub cities", () => {
    expect(CORRIDORS).toHaveLength(10);
    expect(CITIES.length).toBeGreaterThanOrEqual(50);
    expect(GUIDES).toHaveLength(6);
    expect(SERVICES).toHaveLength(9);
  });

  it("keeps corridor city keys resolvable", () => {
    for (const corridor of CORRIDORS) {
      for (const key of corridor.cities) {
        expect(getCityByKey(key), `${corridor.slug} -> ${key}`).toBeTruthy();
      }
    }
  });

  it("does not invent shop phones, street addresses, or reviews", () => {
    const blob = JSON.stringify({ CITIES, CORRIDORS, GUIDES });
    expect(blob).not.toMatch(PHONE_RE);
    expect(blob).not.toMatch(/\b\d{3,5}\s+[A-Za-z0-9.'-]+\s+(Street|Avenue|Blvd|Drive)\b/);
    expect(blob.toLowerCase()).not.toContain("5-star");
    expect(blob.toLowerCase()).not.toContain("customer review");
  });

  it("finds cities, corridors, and services from emergency search", () => {
    expect(searchDirectory("Kansas City")[0]?.href).toBe("/locations/mo/kansas-city");
    expect(searchDirectory("I-70")[0]?.href).toBe("/corridors/i-70");
    expect(searchDirectory("reefer").some((hit) => hit.kind === "service")).toBe(true);
  });

  it("rejects incomplete shop submissions", () => {
    const result = validateSubmission({ shopName: "A" });
    expect(result.ok).toBe(false);
  });

  it("loads all 40 verified shops without changing contact fields", () => {
    expect(VERIFIED_SHOPS).toHaveLength(40);
    expect(sourceShops).toHaveLength(40);
    expect(VERIFIED_SHOPS).toEqual(sourceShops);
    const cities = new Set(VERIFIED_SHOPS.map((shop) => `${shop.state_slug}/${shop.city_slug}`));
    expect(cities.size).toBe(18);
    expect(shopsForCity("mo", "kansas-city")).toHaveLength(3);
    expect(shopsForCorridor("i-70").length).toBeGreaterThan(0);
    for (const shop of VERIFIED_SHOPS) {
      expect(shop.phone).toMatch(PHONE_RE);
      expect(shop.website.startsWith("https://")).toBe(true);
      expect(shop.source_url.startsWith("https://")).toBe(true);
      expect(shop.hours).toBe("24/7");
    }
  });

  it("surfaces verified shops in emergency search", () => {
    expect(searchDirectory("Tobson").some((hit) => hit.kind === "shop")).toBe(true);
  });
});
