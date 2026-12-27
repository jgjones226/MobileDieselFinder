import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ShopForm } from "@/components/ShopForm";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "List or Claim Your Shop Free",
  description:
    "Self-serve listing form for mobile diesel mechanics and roadside repair shops. Free standard listing or Featured Corridor Placement $79/mo founding waitlist.",
  alternates: { canonical: "/list-your-shop" },
};

export default async function ListYourShopPage({
  searchParams,
}: {
  searchParams: Promise<{ claim?: string }>;
}) {
  const params = await searchParams;
  const claimName = params.claim?.trim() ?? "";

  return (
    <div className="space-y-6">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "List your shop", path: "/list-your-shop" },
        ])}
      />
      <h1 className="text-3xl font-black text-white">List or claim your shop free</h1>
      <p className="max-w-3xl leading-7 text-slate-300">
        Mobile diesel mechanics and roadside repair shops can submit coverage,
        a 24/7 phone, and services. Free Standard Listing is open now. Featured
        Corridor Placement is $79/mo on the founding partner waitlist. Nothing
        goes live until it is reviewed.
      </p>
      {claimName !== "" && (
        <p className="rounded-lg border border-amber/40 bg-slate px-4 py-3 text-sm text-slate-200">
          Claiming listing for <strong className="text-amber">{claimName}</strong>.
        </p>
      )}
      <ShopForm defaultShopName={claimName} />
    </div>
  );
}
