import { useState } from "preact/hooks";

import { EmptyState } from "../../components/EmptyState";
import { ProductCard } from "../../components/ProductCard";
import { useDB } from "../../lib/store";
import { CATEGORIES, type Category } from "../../types";

const FILTERS: Array<Category | "All"> = ["All", ...CATEGORIES];

export function Menu() {
  const db = useDB();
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

  return (
    <>
      <section class="page-head">
        <div class="container narrow">
          <p class="eyebrow">The menu</p>
          <h1>Fresh from the oven</h1>
          <p class="lead">
            Breads are baked in small batches. Availability changes with the
            day, so the menu shows what is on the shelf right now.
          </p>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <div class="menu-tools">
            <div class="chips" role="group" aria-label="Filter by category">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  class={`chip${category === item ? " is-active" : ""}`}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  data-testid={`filter-${item.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <input
              class="search-input"
              type="search"
              value={query}
              placeholder="Search bakes"
              aria-label="Search bakes"
              onInput={(event) => setQuery(event.currentTarget.value)}
              data-testid="menu-search"
            />
          </div>

          {results.length === 0 ? (
            <EmptyState title="No bakes match that search">
              Try another word or choose a different category.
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
