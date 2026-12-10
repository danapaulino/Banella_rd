import { useState } from "preact/hooks";

import { Button } from "../../components/Button";
import { EmptyState } from "../../components/EmptyState";
import { Modal } from "../../components/Modal";
import { money } from "../../lib/format";
import { CATEGORY_KEYS, useT } from "../../lib/i18n";
import { deleteProduct, setProductAvailable, useDB } from "../../lib/store";
import { CATEGORIES, type Category } from "../../types";
import { AdminLayout } from "../../layout/AdminLayout";

export function Products() {
  const db = useDB();
  const t = useT();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  const search = query.trim().toLowerCase();
  const products = db.products
    .filter((product) => category === "all" || product.category === category)
    .filter(
      (product) =>
        !search ||
        `${product.name} ${product.description}`.toLowerCase().includes(search),
    )
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name));

  const target = pendingDelete
    ? db.products.find((product) => product.id === pendingDelete)
    : undefined;

  return (
    <AdminLayout
      title={t("admin.products.title")}
      subtitle={t("admin.products.subtitle")}
    >
      <div class="toolbar">
        <input
          class="search-input"
          type="search"
          value={query}
          placeholder={t("admin.products.search")}
          aria-label={t("admin.products.searchLabel")}
          onInput={(event) => setQuery(event.currentTarget.value)}
          data-testid="products-search"
        />
        <select
          class="select-compact"
          value={category}
          aria-label={t("admin.products.filterLabel")}
          onChange={(event) =>
            setCategory(event.currentTarget.value as Category | "all")
          }
        >
          <option value="all">{t("admin.products.allCategories")}</option>
          {CATEGORIES.map((value) => (
            <option key={value} value={value}>
              {t(CATEGORY_KEYS[value])}
            </option>
          ))}
        </select>
        <a
          class="btn btn-primary"
          href="#/admin/products/new"
          data-testid="add-product"
        >
          {t("admin.products.add")}
        </a>
      </div>

      {products.length === 0 ? (
        <EmptyState title={t("admin.products.emptyTitle")}>
          {t("admin.products.emptyBody")}
        </EmptyState>
      ) : (
        <div class="table-wrap" data-testid="products-table">
          <table class="data-table">
            <thead>
              <tr>
                <th>{t("table.product")}</th>
                <th>{t("table.category")}</th>
                <th class="align-right">{t("table.price")}</th>
                <th class="align-right">{t("table.stock")}</th>
                <th>{t("table.status")}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} data-testid="product-row">
                  <td>
                    <div class="row-product">
                      {product.image ? (
                        <img class="table-thumb" src={product.image} alt="" />
                      ) : null}
                      <div>
                        <span class="cell-strong">{product.name}</span>
                        <span class="cell-muted">{product.description}</span>
                      </div>
                    </div>
                  </td>
                  <td>{t(CATEGORY_KEYS[product.category])}</td>
                  <td class="align-right">{money(product.price)}</td>
                  <td class="align-right">{product.stock}</td>
                  <td>
                    <button
                      class={`toggle${product.available ? " is-on" : ""}`}
                      aria-pressed={product.available}
                      onClick={() =>
                        setProductAvailable(product.id, !product.available)
                      }
                      data-testid="toggle-available"
                    >
                      {product.available
                        ? t("admin.products.available")
                        : t("admin.products.hidden")}
                    </button>
                  </td>
                  <td class="align-right">
                    <div class="row-actions">
                      <a
                        class="btn btn-secondary btn-sm"
                        href={`#/admin/products/${product.id}`}
                        data-testid="edit-product"
                      >
                        {t("admin.products.edit")}
                      </a>
                      <button
                        class="link-danger"
                        onClick={() => setPendingDelete(product.id)}
                        data-testid="delete-product"
                      >
                        {t("admin.products.delete")}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {target ? (
        <Modal
          title={t("admin.products.deleteTitle")}
          onClose={() => setPendingDelete(null)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setPendingDelete(null)}>
                {t("admin.products.keep")}
              </Button>
              <Button
                variant="danger"
                data-testid="confirm-delete"
                onClick={async () => {
                  await deleteProduct(target.id);
                  setPendingDelete(null);
                }}
              >
                {t("admin.products.deleteBtn")}
              </Button>
            </>
          }
        >
          <p>{t("admin.products.deleteBody", { name: target.name })}</p>
        </Modal>
      ) : null}
    </AdminLayout>
  );
}
