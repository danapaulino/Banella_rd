import { useState } from "preact/hooks";

import { Artwork } from "../../components/Artwork";
import { ProductCard } from "../../components/ProductCard";
import { money } from "../../lib/format";
import { CATEGORY_KEYS, useT } from "../../lib/i18n";
import { addToCart, useDB } from "../../lib/store";
import { NotFound } from "../NotFound";

export function ProductDetail({ id }: { id: string }) {
  const db = useDB();
  const t = useT();
  const product = db.products.find((item) => item.id === id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return <NotFound />;
  }

  const soldOut = !product.available || product.stock <= 0;
  const related = db.products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);
  const categoryName = t(CATEGORY_KEYS[product.category]);

  return (
    <>
      <section class="section">
        <div class="container">
          <a class="back-link" href="#/menu">
            {t("detail.back")}
          </a>

          <div class="detail-grid">
            <div class="detail-art">
              <Artwork tint={product.tint} label={product.name} />
            </div>

            <div class="detail-body">
              <p class="eyebrow">{categoryName}</p>
              <h1>{product.name}</h1>
              <p class="detail-price">{money(product.price)}</p>
              <p class="lead">{product.description}</p>

              <div class="detail-meta">
                <div>
                  <span class="meta-label">{t("detail.availability")}</span>
                  <span>
                    {soldOut
                      ? t("detail.soldOut")
                      : t("detail.left", { count: product.stock })}
                  </span>
                </div>
                <div>
                  <span class="meta-label">{t("detail.allergens")}</span>
                  <span class="chips chips-static">
                    {product.allergens.map((allergen) => (
                      <span class="chip chip-static" key={allergen}>
                        {allergen}
                      </span>
                    ))}
                  </span>
                </div>
              </div>

              {soldOut ? (
                <p class="notice notice-warm">{t("detail.soldOutNote")}</p>
              ) : (
                <div class="detail-actions">
                  <div class="qty-control qty-lg">
                    <button
                      class="icon-btn"
                      aria-label={t("detail.decrease")}
                      onClick={() => setQty((value) => Math.max(1, value - 1))}
                    >
                      −
                    </button>
                    <span aria-live="polite">{qty}</span>
                    <button
                      class="icon-btn"
                      aria-label={t("detail.increase")}
                      onClick={() =>
                        setQty((value) => Math.min(product.stock, value + 1))
                      }
                    >
                      +
                    </button>
                  </div>
                  <button
                    class="btn btn-primary"
                    onClick={() => {
                      addToCart(product.id, qty);
                      setAdded(true);
                    }}
                    data-testid="detail-add"
                  >
                    {t("detail.add")}
                  </button>
                </div>
              )}

              {added ? (
                <p class="notice notice-sage" role="status">
                  {t("detail.added")}
                </p>
              ) : null}

              <p class="muted detail-note">{t("detail.note")}</p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section class="section-tight">
          <div class="container">
            <div class="section-head">
              <h2>{t("detail.more", { category: categoryName.toLocaleLowerCase() })}</h2>
            </div>
            <div class="product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
