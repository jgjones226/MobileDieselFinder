import Link from "next/link";
import { isSafeHttpUrl, telHref, type VerifiedShop } from "@/lib/shops";

export function ShopCard({ shop }: { shop: VerifiedShop }) {
  const website = isSafeHttpUrl(shop.website) ? shop.website : null;
  const claimHref = `/list-your-shop?claim=${encodeURIComponent(shop.name)}`;

  return (
    <article className="rounded-xl border border-amber/30 bg-slate p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-black text-white">{shop.name}</h3>
          <p className="text-sm font-semibold text-slate-300">
            {shop.city}, {shop.state}
          </p>
        </div>
        {shop.hours === "24/7" && (
          <span className="rounded bg-amber px-2 py-1 text-xs font-black uppercase tracking-wide text-charcoal">
            Verified 24/7
          </span>
        )}
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-200">{shop.coverage_note}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {shop.services.map((service) => (
          <li
            key={service}
            className="rounded-full bg-cobalt/30 px-3 py-1 text-xs font-bold text-slate-100"
          >
            {service}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <a
          href={telHref(shop.phone)}
          className="inline-flex min-h-14 flex-1 items-center justify-center rounded-lg bg-amber px-4 text-lg font-black text-charcoal no-underline"
        >
          Call {shop.phone}
        </a>
        {website && (
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 flex-1 items-center justify-center rounded-lg border border-cobalt px-4 font-bold text-white no-underline"
          >
            Website
          </a>
        )}
      </div>
      <Link href={claimHref} className="mt-3 inline-flex min-h-11 items-center text-sm text-slate-300">
        Own this shop? Claim & upgrade listing
      </Link>
    </article>
  );
}
