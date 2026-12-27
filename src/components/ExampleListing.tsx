"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/services";

export function ExampleListing({ cityName }: { cityName: string }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="rounded-xl border border-amber/50 bg-slate p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-wider text-amber">Example Listing</p>
          <h2 className="text-xl font-black text-white">Featured $79/mo preview</h2>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="min-h-12 rounded-lg border border-amber px-4 font-bold text-amber"
        >
          {open ? "Hide example" : "Show example"}
        </button>
      </div>
      {open && (
        <article className="mt-4 rounded-lg border border-dashed border-amber/60 bg-charcoal p-4">
          <p className="inline-block rounded bg-amber px-2 py-1 text-xs font-black uppercase text-charcoal">
            Example Listing
          </p>
          <h3 className="mt-3 text-lg font-black text-white">
            Sample Featured Shop — {cityName}
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            This is a layout preview of a Featured Corridor Placement card. It is
            not a real shop. No phone number, street address, or customer reviews
            are shown.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {SERVICES.slice(0, 4).map((service) => (
              <li
                key={service.slug}
                className="rounded-full bg-cobalt/30 px-3 py-1 text-xs font-bold text-slate-100"
              >
                {service.name}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm font-bold text-amber">Featured Corridor Placement · $79/mo</p>
        </article>
      )}
    </section>
  );
}
