"use client";

import { useMemo, useState } from "react";
import { ShopCard } from "@/components/ShopCard";
import { SERVICES } from "@/lib/services";
import { shopMatchesService, type VerifiedShop } from "@/lib/shops";

export function CityShopDirectory({
  cityName,
  shops,
}: {
  cityName: string;
  shops: VerifiedShop[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const selected = SERVICES.find((service) => service.slug === active) ?? null;
  const visible = useMemo(() => {
    if (!selected) return shops;
    return shops.filter((shop) => shopMatchesService(shop, selected));
  }, [selected, shops]);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-black text-white">Services in {cityName}</h2>
        <p className="mt-1 text-sm text-slate-300">
          Filter verified 24/7 shops by the roadside work you need.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActive(null)}
            className={`min-h-11 rounded-full px-3 text-sm font-bold ${
              active === null ? "bg-amber text-charcoal" : "bg-slate text-slate-100"
            }`}
          >
            All services
          </button>
          {SERVICES.map((service) => (
            <button
              key={service.slug}
              type="button"
              onClick={() => setActive(service.slug)}
              className={`min-h-11 rounded-full px-3 text-sm font-bold ${
                active === service.slug ? "bg-amber text-charcoal" : "bg-slate text-slate-100"
              }`}
            >
              {service.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-black text-white">
          Verified shops in {cityName}
          <span className="ml-2 text-base font-bold text-amber">{visible.length}</span>
        </h2>
        <div className="mt-3 grid gap-3">
          {visible.length === 0 ? (
            <p className="rounded-lg bg-slate p-4 text-sm text-slate-300">
              No verified shop on this page lists that service yet. Try another
              filter or call a shop for current availability.
            </p>
          ) : (
            visible.map((shop) => <ShopCard key={`${shop.name}-${shop.phone}`} shop={shop} />)
          )}
        </div>
      </div>
    </section>
  );
}
