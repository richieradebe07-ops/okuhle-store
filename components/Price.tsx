import { savings, type Product } from "@/lib/products";
import { formatRand } from "@/lib/site";

export function Price({ product, showSaving = false }: { product: Product; showSaving?: boolean }) {
  const saved = savings(product);
  return (
    <p className="price">
      <span className="price__now">{formatRand(product.price)}</span>
      {saved > 0 && (
        <>
          <s>
            <span className="sr-only">Was </span>
            {formatRand(product.compareAtPrice!)}
          </s>
          {showSaving && <span className="price__save">Save {formatRand(saved)}</span>}
        </>
      )}
    </p>
  );
}
