import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ShopResults } from "@/components/ShopResults";
import { cityPath, getCityByKey } from "@/lib/cities";
import { CORRIDORS, getCorridor } from "@/lib/corridors";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { SERVICES } from "@/lib/services";
import { shopCountForCity, shopsForCorridor } from "@/lib/shops";

export function generateStaticParams() {
  return CORRIDORS.map((corridor) => ({ slug: corridor.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const corridor = getCorridor(slug);
  if (!corridor) return { title: "Corridor not found" };
  return {
    title: corridor.title,
    description: corridor.summary,
    alternates: { canonical: `/corridors/${corridor.slug}` },
    openGraph: {
      title: corridor.title,
      description: corridor.summary,
    },
  };
}

export default async function CorridorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const corridor = getCorridor(slug);
  if (!corridor) notFound();

  const cities = corridor.cities
    .map((key) => getCityByKey(key))
    .filter((city) => city !== undefined);
  const shops = shopsForCorridor(corridor.slug);

  return (
    <article className="space-y-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Corridors", path: "/corridors" },
          { name: corridor.name, path: `/corridors/${corridor.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(corridor.faqs)} />

      <header className="rounded-xl border border-amber/30 bg-slate p-5">
        <p className="text-sm font-black uppercase tracking-widest text-amber">
          Interstate corridor
        </p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">{corridor.title}</h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-200">{corridor.summary}</p>
        <p className="mt-3 text-sm font-bold text-amber">
          {shops.length} verified 24/7 shop{shops.length === 1 ? "" : "s"} on this corridor
        </p>
      </header>

      <ShopResults title={`Verified shops along ${corridor.name}`} shops={shops} />

      <section>
        <h2 className="text-2xl font-black text-white">Key cities and exits</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {corridor.keyExits.map((exit) => (
            <li key={exit.label} className="rounded-lg bg-slate p-4">
              <p className="font-bold text-amber">{exit.label}</p>
              <p className="mt-1 text-sm text-slate-300">{exit.note}</p>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          {cities.map((city) => (
            <Link
              key={`${city.state}-${city.slug}`}
              href={cityPath(city)}
              className="inline-flex min-h-11 items-center rounded-full bg-cobalt px-3 text-sm font-bold text-white no-underline"
            >
              {city.name}, {city.state.toUpperCase()}
              {shopCountForCity(city.state, city.slug) > 0
                ? ` · ${shopCountForCity(city.state, city.slug)} shops`
                : ""}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-black text-white">Common roadside services</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <li key={service.slug} className="rounded-lg bg-slate p-4">
              <p className="font-bold text-white">{service.name}</p>
              <p className="mt-1 text-sm text-slate-300">{service.short}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-black text-white">Corridor hazards</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-200">
          {corridor.hazards.map((hazard) => (
            <li key={hazard}>{hazard}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-black text-white">Breakdown triage tips</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-200">
          {corridor.triageTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-black text-white">{corridor.name} FAQs</h2>
        <dl className="mt-3 space-y-3">
          {corridor.faqs.map((faq) => (
            <div key={faq.question} className="rounded-lg bg-slate p-4">
              <dt className="font-bold text-white">{faq.question}</dt>
              <dd className="mt-1 text-sm leading-6 text-slate-300">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Link
        href="/list-your-shop"
        className="inline-flex min-h-14 items-center rounded-lg bg-amber px-5 font-black text-charcoal no-underline"
      >
        List or Claim Your Shop Free
      </Link>
    </article>
  );
}
