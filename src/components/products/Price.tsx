import { formatTTD, salePrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export default function Price({ product, large }: { product: Product; large?: boolean }) {
  const now = salePrice(product);
  const off = product.discountPercent;
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span className={large ? "text-3xl font-semibold" : "font-semibold"}>{formatTTD(now)}</span>
        {off > 0 && <s className="text-sm text-neutral-500">{formatTTD(product.priceCents)}</s>}
      </div>
      {off > 0 && (
        <p className="text-xs font-medium text-emerald-700">
          Save {formatTTD(product.priceCents - now)} ({off}%)
        </p>
      )}
    </div>
  );
}
