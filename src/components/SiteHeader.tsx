import Link from "next/link";

const NAV = [
  { href: "/corridors", label: "Corridors" },
  { href: "/guides", label: "Guides" },
  { href: "/list-your-shop", label: "List shop" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-amber/30 bg-charcoal/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex min-h-12 items-center gap-2 no-underline">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-amber text-lg font-black text-charcoal">
            MD
          </span>
          <span className="leading-tight">
            <span className="block text-base font-black tracking-tight text-white">
              MobileDieselFinder
            </span>
            <span className="block text-xs font-semibold uppercase tracking-wider text-amber">
              24/7 roadside diesel
            </span>
          </span>
        </Link>
        <nav className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-12 items-center justify-center rounded bg-slate px-2 text-sm font-bold text-slate-100 no-underline hover:bg-slate-700 sm:bg-transparent sm:px-3"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
