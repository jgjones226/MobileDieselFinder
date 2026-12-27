import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black text-white">Page not found</h1>
      <p className="text-slate-300">That corridor, city, or guide is not in the directory.</p>
      <Link href="/" className="inline-flex min-h-12 items-center font-bold text-amber">
        Back to emergency search
      </Link>
    </div>
  );
}
