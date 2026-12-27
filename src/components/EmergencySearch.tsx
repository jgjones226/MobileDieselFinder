"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ShopCard } from "@/components/ShopCard";
import { searchDirectory } from "@/lib/search";
import { SERVICES } from "@/lib/services";
import { searchShops } from "@/lib/shops";

export function EmergencySearch({ initialQuery = "" }: { initialQuery?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const hits = useMemo(() => searchDirectory(query), [query]);
  const shops = useMemo(() => searchShops(query).slice(0, 6), [query]);

  function go(href: string) {
    router.push(href);
  }

  return (
    <section className="rounded-xl border border-amber/40 bg-slate p-4 shadow-lg sm:p-6">
      <label htmlFor="emergency-search" className="block text-sm font-bold uppercase tracking-wide text-amber">
        Instant emergency search
      </label>
      <p className="mt-1 text-sm text-slate-300">
        City / state, interstate corridor, or service needed.
      </p>
      <form
        className="mt-3 flex flex-col gap-3 sm:flex-row"
        onSubmit={(event) => {
          event.preventDefault();
          if (hits[0]) go(hits[0].href);
        }}
      >
        <input
          id="emergency-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Kansas City, I-70, DPF regen…"
          className="min-h-14 flex-1 rounded-lg border border-slate-500 bg-charcoal px-4 text-lg text-white placeholder:text-slate-400"
          autoComplete="off"
        />
        <button
          type="submit"
          className="min-h-14 rounded-lg bg-amber px-6 text-lg font-black text-charcoal"
        >
          Find help
        </button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {SERVICES.map((service) => (
          <button
            key={service.slug}
            type="button"
            onClick={() => setQuery(service.name)}
            className="min-h-11 rounded-full border border-cobalt/60 bg-charcoal px-3 text-sm font-semibold text-slate-100"
          >
            {service.name}
          </button>
        ))}
      </div>
      {query.trim() !== "" && (
        <ul className="mt-4 divide-y divide-slate-600 overflow-hidden rounded-lg border border-slate-600">
          {hits.length === 0 ? (
            <li className="bg-charcoal px-4 py-3 text-sm text-slate-300">
              No match. Try a city, I-70, or a service name.
            </li>
          ) : (
            hits.map((hit) => (
              <li key={`${hit.kind}-${hit.href}-${hit.title}`}>
                <button
                  type="button"
                  onClick={() => go(hit.href)}
                  className="flex min-h-14 w-full flex-col items-start bg-charcoal px-4 py-3 text-left hover:bg-slate"
                >
                  <span className="font-bold text-white">{hit.title}</span>
                  <span className="text-sm text-slate-300">{hit.detail}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
      {shops.length > 0 && (
        <div className="mt-4 space-y-3">
          <p className="text-sm font-bold text-amber">
            {shops.length} matching verified shop{shops.length === 1 ? "" : "s"}
          </p>
          {shops.map((shop) => (
            <ShopCard key={`${shop.name}-${shop.phone}`} shop={shop} />
          ))}
        </div>
      )}
    </section>
  );
}
