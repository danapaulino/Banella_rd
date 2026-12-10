import { useState } from "preact/hooks";

import { EmptyState } from "../../components/EmptyState";
import { ProductCard } from "../../components/ProductCard";
import { CATEGORY_KEYS, useT } from "../../lib/i18n";
import { useDB } from "../../lib/store";
import { CATEGORIES, type Category } from "../../types";

const FILTERS: Array<Category | "All"> = ["All", ...CATEGORIES];

export function Menu() {
  const db = useDB();
  const t = useT();
  const [category, setCategory] = useState<Category | "All">("All");
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  const results = db.products.filter((product) => {
    const inCategory = category === "All" || product.category === category;
    const matches =
      !search ||
      `${product.name} ${product.description} ${product.category}`
        .toLowerCase()
        .includes(search);
    return inCategory && matches;
  });

  const label = (item: Category | "All") =>
    item === "All" ? t("category.all") : t(CATEGORY_KEYS[item]);

  return (
    <>
      <section class="page-head">
        <div class="container narrow">
          <p class="eyebrow">{t("menu.eyebrow")}</p>
          <h1>{t("menu.title")}</h1>
          <p class="lead">{t("menu.lead")}</p>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <div class="menu-tools">
            <div class="chips" role="group" aria-label={t("menu.filter")}>
              {FILTERS.map((item) => (
                <button
                  key={item}
                  class={`chip${category === item ? " is-active" : ""}`}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  data-testid={`filter-${item.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {label(item)}
                </button>
              ))}
            </div>
            <input
              class="search-input"
              type="search"
              value={query}
              placeholder={t("menu.search")}
              aria-label={t("menu.search")}
              onInput={(event) => setQuery(event.currentTarget.value)}
              data-testid="menu-search"
            />
          </div>

          {results.length === 0 ? (
            <EmptyState title={t("menu.emptyTitle")}>
              {t("menu.emptyBody")}
            </EmptyState>
          ) : (
            <div class="product-grid">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
