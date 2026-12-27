import Link from "next/link";
import { CORRIDORS } from "@/lib/corridors";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate bg-slate">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-lg font-black text-white">MobileDieselFinder.com</p>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            A 24/7 directory for stranded drivers, owner-operators, and fleet
            dispatch. Example listings are labeled. We do not invent shop phones
            or reviews.
          </p>
        </div>
        <div>
          <p className="font-bold text-amber">Freight corridors</p>
          <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">
            {CORRIDORS.map((corridor) => (
              <li key={corridor.slug}>
                <Link
                  className="inline-flex min-h-12 min-w-12 items-center text-slate-200"
                  href={`/corridors/${corridor.slug}`}
                >
                  {corridor.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-amber">For shops</p>
          <ul className="mt-2 space-y-2 text-sm">
            <li>
              <Link className="inline-flex min-h-12 items-center" href="/list-your-shop">
                List or claim your shop free
              </Link>
            </li>
            <li>
              <Link className="inline-flex min-h-12 items-center" href="/guides">
                Diesel fault code & roadside guides
              </Link>
            </li>
            <li>
              <Link className="inline-flex min-h-12 items-center" href="/admin/submissions">
                Submission review
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
