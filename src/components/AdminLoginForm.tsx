"use client";

import { FormEvent, useState } from "react";

export function AdminLoginForm() {
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const token = String(new FormData(event.currentTarget).get("token") ?? "");
    setSaving(true);
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token }),
    });
    setSaving(false);
    if (!response.ok) {
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      setError(payload.error ?? "Could not unlock review.");
      return;
    }
    window.location.reload();
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-3 rounded-xl border border-amber/30 bg-slate p-5">
      <label className="block text-sm font-bold">
        Access token
        <input
          name="token"
          type="password"
          required
          className="mt-1 min-h-12 w-full rounded-lg border border-slate-500 bg-charcoal px-3 text-white"
        />
      </label>
      <button
        type="submit"
        disabled={saving}
        className="min-h-12 rounded-lg bg-amber px-4 font-black text-charcoal"
      >
        {saving ? "Checking…" : "Unlock submissions"}
      </button>
      {error && <p className="text-amber">{error}</p>}
    </form>
  );
}
