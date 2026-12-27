import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/lib/guides";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Diesel Fault Code & Roadside Guide Hub",
  description:
    "Mechanic-written roadside guides for DEF derates, DPF regen, air brake leaks, Cummins and Detroit fault codes, callout costs, and reefer shutdowns.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndexPage() {
  return (
    <div className="space-y-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <h1 className="text-3xl font-black text-white">Diesel fault code & roadside guides</h1>
      <p className="max-w-3xl text-slate-300">
        Evergreen breakdown guides for high-intent roadside searches. Written for
        drivers and dispatch, not as a substitute for a trained tech.
      </p>
      <div className="grid gap-3">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="rounded-xl border border-slate-600 bg-slate p-4 no-underline"
          >
            <p className="text-xl font-black text-white">{guide.title}</p>
            <p className="mt-1 text-sm text-slate-300">{guide.description}</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-wide text-amber">
              {guide.readMinutes} min read
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
