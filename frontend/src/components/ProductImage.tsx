import type { Product } from "../types";
import { Artwork } from "./Artwork";

/** The product photo, or the drawn artwork when there is no photo yet. */
export function ProductImage({ product }: { product: Product }) {
  if (product.image) {
    return (
      <img
        class="product-photo"
        src={product.image}
        alt={product.name}
        loading="lazy"
      />
    );
  }
  return <Artwork tint={product.tint} label={product.name} />;
}
