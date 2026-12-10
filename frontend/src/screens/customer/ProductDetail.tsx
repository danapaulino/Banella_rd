import { useState } from "preact/hooks";

import { Artwork } from "../../components/Artwork";
import { ProductCard } from "../../components/ProductCard";
import { money } from "../../lib/format";
import { addToCart, useDB } from "../../lib/store";
import { NotFound } from "../NotFound";

export function ProductDetail({ id }: { id: string }) {
  const db = useDB();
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

  return (
    <>
      <section class="section">
        <div class="container">
          <a class="back-link" href="#/menu">
            ← Back to the menu
          </a>

          <div class="detail-grid">
            <div class="detail-art">
              <Artwork tint={product.tint} label={product.name} />
            </div>

            <div class="detail-body">
              <p class="eyebrow">{product.category}</p>
              <h1>{product.name}</h1>
              <p class="detail-price">{money(product.price)}</p>
              <p class="lead">{product.description}</p>

              <div class="detail-meta">
                <div>
                  <span class="meta-label">Availability</span>
                  <span>
                    {soldOut
                      ? "Sold out"
                      : `${product.stock} left this week`}
                  </span>
                </div>
                <div>
                  <span class="meta-label">Allergens</span>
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
                <p class="notice notice-warm">
                  This bake is sold out. Try another loaf from the menu.
                </p>
              ) : (
                <div class="detail-actions">
                  <div class="qty-control qty-lg">
                    <button
                      class="icon-btn"
                      aria-label="Decrease quantity"
                      onClick={() => setQty((value) => Math.max(1, value - 1))}
                    >
                      −
                    </button>
                    <span aria-live="polite">{qty}</span>
                    <button
                      class="icon-btn"
                      aria-label="Increase quantity"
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
                    Add to order
                  </button>
                </div>
              )}

              {added ? (
                <p class="notice notice-sage" role="status">
                  Added to your basket. Use the Order button to check out.
                </p>
              ) : null}

              <p class="muted detail-note">
                Baked fresh for your pickup day. Ingredients and allergens are
                provided by the bakery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 ? (
        <section class="section-tight">
          <div class="container">
            <div class="section-head">
              <h2>More {product.category.toLowerCase()}</h2>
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
