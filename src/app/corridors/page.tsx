import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { CORRIDORS } from "@/lib/corridors";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "US Freight Interstate Corridors",
  description:
    "Mobile diesel and roadside semi repair pages for I-70, I-80, I-40, I-35, I-95, I-10, I-5, I-90, I-75, and I-65.",
  alternates: { canonical: "/corridors" },
};

export default function CorridorsIndexPage() {
  return (
    <div className="space-y-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Corridors", path: "/corridors" },
        ])}
      />
      <h1 className="text-3xl font-black text-white">Freight interstate corridors</h1>
      <p className="text-slate-300">
        Dedicated roadside diesel pages for the ten major US freight interstates.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {CORRIDORS.map((corridor) => (
          <Link
            key={corridor.slug}
            href={`/corridors/${corridor.slug}`}
            className="rounded-xl border border-amber/30 bg-slate p-4 no-underline"
          >
            <p className="text-2xl font-black text-amber">{corridor.name}</p>
            <p className="mt-1 text-sm text-slate-300">{corridor.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
