import type { Product } from "../types";
import { money } from "../lib/format";
import { CATEGORY_KEYS, useT } from "../lib/i18n";
import { addToCart } from "../lib/store";
import { Artwork } from "./Artwork";

export function ProductCard({ product }: { product: Product }) {
  const t = useT();
  const soldOut = !product.available || product.stock <= 0;

  return (
    <article class="product-card" data-testid="product-card">
      <a
        class="product-card-media"
        href={`#/menu/${product.id}`}
        aria-label={t("card.view", { name: product.name })}
      >
        <Artwork tint={product.tint} label={product.name} />
      </a>
      <div class="product-card-body">
        <p class="eyebrow">{t(CATEGORY_KEYS[product.category])}</p>
        <h3>
          <a href={`#/menu/${product.id}`}>{product.name}</a>
        </h3>
        <p class="product-desc">{product.description}</p>
        <div class="product-card-foot">
          <span class="price">{money(product.price)}</span>
          {soldOut ? (
            <span class="badge badge-cancelled">{t("card.soldOut")}</span>
          ) : (
            <button
              class="btn btn-secondary btn-sm"
              onClick={() => addToCart(product.id)}
              data-testid="add-to-cart"
            >
              {t("card.add")}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
