import type { Metadata } from "next";
import Link from "next/link";
import { EmergencySearch } from "@/components/EmergencySearch";
import { JsonLd } from "@/components/JsonLd";
import { ShopResults } from "@/components/ShopResults";
import { TriageChecklist } from "@/components/TriageChecklist";
import { CITIES, cityPath } from "@/lib/cities";
import { CORRIDORS } from "@/lib/corridors";
import { faqJsonLd, websiteJsonLd } from "@/lib/jsonld";
import { SERVICES } from "@/lib/services";
import { searchShops, shopCountForCity, shopCountForCorridor, VERIFIED_SHOPS } from "@/lib/shops";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} | 24/7 Mobile Diesel & Roadside Semi Repair`,
  description: SITE_TAGLINE,
  alternates: { canonical: "/" },
};

const HOME_FAQS = [
  {
    question: "Who is MobileDieselFinder for?",
    answer:
      "Stranded truck drivers, owner-operators, and fleet dispatchers who need 24/7 mobile diesel or roadside semi repair along major US freight corridors.",
  },
  {
    question: "Are the shop listings real businesses?",
    answer:
      "Verified city pages list real 24/7 shops with the phone numbers and websites from their public listings. Cities without verified shops yet show a founding-shop CTA and a labeled Example Listing. We do not invent phones, addresses, or reviews.",
  },
  {
    question: "How do I brief a roadside tech?",
    answer:
      "Use the breakdown triage checklist: unit number, engine make, SPN/FMI, mile marker, and whether the truck is derated or down.",
  },
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; service?: string }>;
}) {
  const params = await searchParams;
  const service = SERVICES.find((item) => item.slug === params.service);
  const matchedShops = searchShops(params.q ?? "", params.service);

  return (
    <div className="space-y-10">
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={faqJsonLd(HOME_FAQS)} />

      <section className="rounded-xl border border-amber/30 bg-slate p-5 sm:p-8">
        <p className="text-sm font-black uppercase tracking-widest text-amber">
          Emergency roadside utility
        </p>
        <h1 className="mt-2 text-3xl font-black leading-tight text-white sm:text-5xl">
          24/7 mobile diesel & roadside semi repair
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-200">
          Built for a phone in a truck cab at 2 AM. Search a city, interstate, or
          service. Copy a breakdown packet. Get a tech moving.
        </p>
      </section>

      <EmergencySearch initialQuery={params.q ?? ""} />

      {service && (
        <p className="rounded-lg border border-cobalt/50 bg-slate px-4 py-3 text-sm">
          Filtering for <strong className="text-amber">{service.name}</strong>. Matching
          verified shops are listed below.
        </p>
      )}

      {(params.q || service) && (
        <div id="shops">
          <ShopResults
            title={service ? `Verified shops for ${service.name}` : "Matching verified shops"}
            shops={matchedShops}
          />
        </div>
      )}

      <section>
        <h2 className="text-2xl font-black text-white">Top freight interstates</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {CORRIDORS.map((corridor) => (
            <Link
              key={corridor.slug}
              href={`/corridors/${corridor.slug}`}
              className="flex min-h-20 flex-col justify-center rounded-xl border border-amber/40 bg-slate px-4 no-underline"
            >
              <span className="text-2xl font-black text-amber">{corridor.name}</span>
              <span className="text-xs font-semibold text-slate-300">{corridor.region}</span>
              <span className="mt-1 text-xs font-bold text-white">
                {shopCountForCorridor(corridor.slug)} verified shops
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="cities">
        <h2 className="text-2xl font-black text-white">Top trucking hub cities</h2>
        <p className="mt-2 text-sm text-slate-300">
          {CITIES.length} freight hubs with local corridor context. {VERIFIED_SHOPS.length}{" "}
          verified 24/7 shops are listed across 18 hubs.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {CITIES.map((city) => (
            <Link
              key={`${city.state}-${city.slug}`}
              href={cityPath(city)}
              className="flex min-h-16 flex-col justify-center rounded-lg border border-slate-600 bg-slate px-3 no-underline"
            >
              <span className="font-bold text-white">{city.name}</span>
              <span className="text-xs uppercase tracking-wide text-amber">
                {city.state} · {city.corridors[0]?.toUpperCase()}
                {shopCountForCity(city.state, city.slug) > 0
                  ? ` · ${shopCountForCity(city.state, city.slug)} shops`
                  : ""}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <TriageChecklist />

      <section className="rounded-xl border border-cobalt/40 bg-slate p-5">
        <h2 className="text-2xl font-black text-white">Mobile diesel shops</h2>
        <p className="mt-2 text-slate-300">
          List or claim your shop free. Featured Corridor Placement is $79/mo on
          the founding partner waitlist.
        </p>
        <Link
          href="/list-your-shop"
          className="mt-4 inline-flex min-h-14 items-center rounded-lg bg-amber px-5 font-black text-charcoal no-underline"
        >
          List or Claim Your Shop Free
        </Link>
      </section>

      <section>
        <h2 className="text-2xl font-black text-white">Breakdown FAQs</h2>
        <dl className="mt-4 space-y-3">
          {HOME_FAQS.map((faq) => (
            <div key={faq.question} className="rounded-lg bg-slate p-4">
              <dt className="font-bold text-white">{faq.question}</dt>
              <dd className="mt-1 text-sm leading-6 text-slate-300">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
