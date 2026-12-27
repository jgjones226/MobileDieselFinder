"use client";

import { FormEvent, useRef, useState } from "react";
import { SERVICES } from "@/lib/services";

export function ShopForm({ defaultShopName = "" }: { defaultShopName?: string }) {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");
  const messageRef = useRef<HTMLParagraphElement>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const services = data.getAll("services").map(String);
    setStatus("saving");
    setMessage("");

    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        shopName: data.get("shopName"),
        contactName: data.get("contactName"),
        phone: data.get("phone"),
        email: data.get("email"),
        coverage: data.get("coverage"),
        services,
        listingTier: data.get("listingTier"),
        notes: data.get("notes"),
      }),
    });

    const payload = (await response.json().catch(() => ({}))) as { error?: string };
    if (!response.ok) {
      setStatus("error");
      setMessage(payload.error ?? "Could not save the submission.");
      return;
    }

    form.reset();
    setStatus("saved");
    setMessage("Submission received. We review founding listings before anything goes live.");
    window.setTimeout(() => messageRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-amber/30 bg-slate p-4 sm:p-6">
      <label className="block text-sm font-bold">
        Shop name
        <input
          name="shopName"
          required
          defaultValue={defaultShopName}
          className="mt-1 min-h-12 w-full rounded-lg border border-slate-500 bg-charcoal px-3 text-white"
        />
      </label>
      <label className="block text-sm font-bold">
        Contact name
        <input name="contactName" required className="mt-1 min-h-12 w-full rounded-lg border border-slate-500 bg-charcoal px-3 text-white" />
      </label>
      <label className="block text-sm font-bold">
        24/7 phone
        <input name="phone" required inputMode="tel" className="mt-1 min-h-12 w-full rounded-lg border border-slate-500 bg-charcoal px-3 text-white" />
      </label>
      <label className="block text-sm font-bold">
        Email
        <input name="email" type="email" required className="mt-1 min-h-12 w-full rounded-lg border border-slate-500 bg-charcoal px-3 text-white" />
      </label>
      <label className="block text-sm font-bold">
        Coverage radius / interstates
        <input
          name="coverage"
          required
          placeholder="75 miles around Kansas City; I-70 and I-35"
          className="mt-1 min-h-12 w-full rounded-lg border border-slate-500 bg-charcoal px-3 text-white"
        />
      </label>
      <fieldset>
        <legend className="text-sm font-bold">Services offered</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <label key={service.slug} className="flex min-h-12 items-center gap-2 rounded-lg bg-charcoal px-3">
              <input type="checkbox" name="services" value={service.slug} />
              <span>{service.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-sm font-bold">Listing type</legend>
        <label className="mt-2 flex min-h-12 items-center gap-2 rounded-lg bg-charcoal px-3">
          <input type="radio" name="listingTier" value="free" defaultChecked />
          <span>Free Standard Listing</span>
        </label>
        <label className="mt-2 flex min-h-12 items-center gap-2 rounded-lg bg-charcoal px-3">
          <input type="radio" name="listingTier" value="featured" />
          <span>Featured Corridor Placement $79/mo — Founding Partner Waitlist</span>
        </label>
      </fieldset>
      <label className="block text-sm font-bold">
        Notes
        <textarea name="notes" rows={4} className="mt-1 w-full rounded-lg border border-slate-500 bg-charcoal px-3 py-2 text-white" />
      </label>
      <button
        type="submit"
        disabled={status === "saving"}
        className="min-h-14 w-full rounded-lg bg-amber px-5 text-lg font-black text-charcoal disabled:opacity-60"
      >
        {status === "saving" ? "Saving…" : "Submit shop listing"}
      </button>
      {message && (
        <p ref={messageRef} className={status === "error" ? "text-amber" : "text-slate-100"}>
          {message}
        </p>
      )}
    </form>
  );
}
