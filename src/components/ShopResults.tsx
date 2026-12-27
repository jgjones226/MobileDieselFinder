import { ShopCard } from "@/components/ShopCard";
import type { VerifiedShop } from "@/lib/shops";

export function ShopResults({
  title,
  shops,
}: {
  title: string;
  shops: VerifiedShop[];
}) {
  if (shops.length === 0) return null;
  return (
    <section>
      <h2 className="text-2xl font-black text-white">
        {title}
        <span className="ml-2 text-base font-bold text-amber">{shops.length}</span>
      </h2>
      <div className="mt-3 grid gap-3">
        {shops.map((shop) => (
          <ShopCard key={`${shop.name}-${shop.phone}`} shop={shop} />
        ))}
      </div>
    </section>
  );
}
