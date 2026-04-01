import type { Product } from "@/features/products/types/products.types";
import CTAW from "@/components/shared/CTAW";
import { ProductImage } from "@/features/products/components/ProductImage";

type Props = {
  product: Product;
  orderLabel: string;
};

export function ProductCard({ product, orderLabel }: Props) {
  return (
    <article
      id={product.id}
      className="flex flex-col overflow-hidden rounded-2xl p-4 pb-5 gap-6  border border-border bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-md scroll-mt-28"
    >
      <div className="relative aspect-square w-full bg-muted">
        <ProductImage
          key={product.id}
          src={product.image}
          alt={product.name}
          className="object-cover rounded-lg"
          sizes="252px"
        />
        <p
          className="pointer-events-none absolute inset-e-4 top-4 z-10 rounded-full border border-border/80 bg-primary px-4 py-1 text-xs font-semibold tabular-nums text-black/70 shadow-sm backdrop-blur-sm"
          aria-label={`${product.price} ${product.currency}`}
        >
          {product.price} {product.currency}
        </p>
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <h3 className="font-manrope text-lg font-bold leading-tight">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {product.description}
        </p>
      </div>
      <CTAW
        single={product}
        orderLabel={orderLabel}
        className="mt-2 w-full drop-shadow-2xl shadow-accent hover:shadow-sm"
      />
    </article>
  );
}
