"use client";

import { useMemo, useState } from "react";
import { SERVICES } from "@/lib/services";

export function ServiceTags({ cityName }: { cityName: string }) {
  const [active, setActive] = useState<string | null>(null);
  const selected = useMemo(
    () => SERVICES.find((service) => service.slug === active) ?? null,
    [active],
  );

  return (
    <section>
      <h2 className="text-xl font-black text-white">Services in {cityName}</h2>
      <p className="mt-1 text-sm text-slate-300">
        Filter the roadside work this city page covers. Live shop cards appear
        after founding listings are approved.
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
      <div className="mt-4 rounded-lg border border-slate-600 bg-slate p-4">
        {selected ? (
          <>
            <p className="font-black text-white">{selected.name}</p>
            <p className="mt-1 text-sm text-slate-300">{selected.short}</p>
          </>
        ) : (
          <p className="text-sm text-slate-300">
            Showing all roadside diesel services for {cityName}. Founding shop
            spots are still open.
          </p>
        )}
      </div>
    </section>
  );
}
