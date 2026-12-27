import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CityShopDirectory } from "@/components/CityShopDirectory";
import { ExampleListing } from "@/components/ExampleListing";
import { JsonLd } from "@/components/JsonLd";
import { ServiceTags } from "@/components/ServiceTags";
import { CITIES, cityPath, getCity } from "@/lib/cities";
import { getCorridor } from "@/lib/corridors";
import { breadcrumbJsonLd, faqJsonLd, shopJsonLd } from "@/lib/jsonld";
import { shopsForCity } from "@/lib/shops";

export function generateStaticParams() {
  return CITIES.map((city) => ({ state: city.state, city: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}): Promise<Metadata> {
  const { state, city: slug } = await params;
  const city = getCity(state, slug);
  if (!city) return { title: "City not found" };
  const title = `24/7 Mobile Diesel Repair in ${city.name}, ${city.state.toUpperCase()}`;
  const description = `Roadside semi repair and mobile diesel help in ${city.name}, ${city.stateName}. ${city.freightContext}`;
  return {
    title,
    description,
    alternates: { canonical: cityPath(city) },
    openGraph: { title, description },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state, city: slug } = await params;
  const city = getCity(state, slug);
  if (!city) notFound();

  const shops = shopsForCity(city.state, city.slug);
  const faqs = [
    {
      question: `Where do truck breakdowns happen around ${city.name}?`,
      answer: city.freightContext,
    },
    {
      question: `Are there live shop phone numbers on this ${city.name} page?`,
      answer:
        shops.length > 0
          ? `Yes. This page lists ${shops.length} verified 24/7 shops with the phone numbers and websites from their public listings.`
          : "Not yet. Founding shop spots are open. Any preview card is labeled Example Listing and does not include a fake phone number, address, or reviews.",
    },
  ];

  return (
    <article className="space-y-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: `${city.name}, ${city.state.toUpperCase()}`, path: cityPath(city) },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      {shops.map((shop) => (
        <JsonLd key={`${shop.name}-${shop.phone}`} data={shopJsonLd(shop)} />
      ))}

      <header className="rounded-xl border border-amber/30 bg-slate p-5">
        <p className="text-sm font-black uppercase tracking-widest text-amber">
          Freight hub
        </p>
        <h1 className="mt-2 text-3xl font-black text-white sm:text-4xl">
          24/7 Mobile Diesel Repair in {city.name}, {city.state.toUpperCase()}
        </h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-200">{city.freightContext}</p>
        {shops.length > 0 && (
          <p className="mt-3 text-sm font-bold text-amber">
            {shops.length} verified 24/7 shop{shops.length === 1 ? "" : "s"} listed
          </p>
        )}
      </header>

      <section>
        <h2 className="text-2xl font-black text-white">Intersecting freight corridors</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {city.corridors.map((corridorSlug) => {
            const corridor = getCorridor(corridorSlug);
            const label = corridor?.name ?? corridorSlug.toUpperCase();
            if (!corridor) {
              return (
                <span
                  key={corridorSlug}
                  className="inline-flex min-h-11 items-center rounded-full bg-slate px-3 text-sm font-bold text-slate-100"
                >
                  {label}
                </span>
              );
            }
            return (
              <Link
                key={corridorSlug}
                href={`/corridors/${corridor.slug}`}
                className="inline-flex min-h-11 items-center rounded-full bg-cobalt px-3 text-sm font-bold text-white no-underline"
              >
                {label}
              </Link>
            );
          })}
        </div>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-slate-200">
          {city.landmarks.map((landmark) => (
            <li key={landmark}>{landmark}</li>
          ))}
        </ul>
      </section>

      {shops.length > 0 ? (
        <CityShopDirectory cityName={city.name} shops={shops} />
      ) : (
        <ServiceTags cityName={city.name} />
      )}

      <section>
        <h2 className="text-2xl font-black text-white">Local triage tips</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-200">
          {city.triageTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-amber/40 bg-slate p-5">
        <h2 className="text-2xl font-black text-white">
          Founding Shop Spots Open in {city.name}
        </h2>
        <p className="mt-2 text-slate-300">
          {shops.length > 0
            ? `Verified shops are listed above. Additional founding spots are still open in ${city.name}.`
            : `No approved shops are listed for ${city.name} yet. Claim a free standard listing or join the Featured $79/mo founding partner waitlist.`}
        </p>
        <Link
          href="/list-your-shop"
          className="mt-4 inline-flex min-h-14 items-center rounded-lg bg-amber px-5 font-black text-charcoal no-underline"
        >
          List or Claim Your Shop Free
        </Link>
      </section>

      {shops.length === 0 && <ExampleListing cityName={city.name} />}

      <section>
        <h2 className="text-2xl font-black text-white">{city.name} FAQs</h2>
        <dl className="mt-3 space-y-3">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-lg bg-slate p-4">
              <dt className="font-bold text-white">{faq.question}</dt>
              <dd className="mt-1 text-sm leading-6 text-slate-300">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
