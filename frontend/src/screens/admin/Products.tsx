import { useState } from "preact/hooks";

import { Button } from "../../components/Button";
import { EmptyState } from "../../components/EmptyState";
import { Modal } from "../../components/Modal";
import { money } from "../../lib/format";
import { deleteProduct, setProductAvailable, useDB } from "../../lib/store";
import { CATEGORIES, type Category } from "../../types";
import { AdminLayout } from "../../layout/AdminLayout";

export function Products() {
  const db = useDB();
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
      title="Products"
      subtitle="What the bakery sells and what is on the shelf."
    >
      <div class="toolbar">
        <input
          class="search-input"
          type="search"
          value={query}
          placeholder="Search products"
          aria-label="Search products"
          onInput={(event) => setQuery(event.currentTarget.value)}
          data-testid="products-search"
        />
        <select
          class="select-compact"
          value={category}
          aria-label="Filter products by category"
          onChange={(event) =>
            setCategory(event.currentTarget.value as Category | "all")
          }
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        <a
          class="btn btn-primary"
          href="#/admin/products/new"
          data-testid="add-product"
        >
          Add product
        </a>
      </div>

      {products.length === 0 ? (
        <EmptyState title="No products match">
          Clear the filters or add a new product.
        </EmptyState>
      ) : (
        <div class="table-wrap" data-testid="products-table">
          <table class="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th class="align-right">Price</th>
                <th class="align-right">Stock</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} data-testid="product-row">
                  <td>
                    <span class="cell-strong">{product.name}</span>
                    <span class="cell-muted">{product.description}</span>
                  </td>
                  <td>{product.category}</td>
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
                      {product.available ? "Available" : "Hidden"}
                    </button>
                  </td>
                  <td class="align-right">
                    <div class="row-actions">
                      <a
                        class="btn btn-secondary btn-sm"
                        href={`#/admin/products/${product.id}`}
                        data-testid="edit-product"
                      >
                        Edit
                      </a>
                      <button
                        class="link-danger"
                        onClick={() => setPendingDelete(product.id)}
                        data-testid="delete-product"
                      >
                        Delete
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
          title="Delete this product?"
          onClose={() => setPendingDelete(null)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setPendingDelete(null)}>
                Keep product
              </Button>
              <Button
                variant="danger"
                data-testid="confirm-delete"
                onClick={async () => {
                  await deleteProduct(target.id);
                  setPendingDelete(null);
                }}
              >
                Delete product
              </Button>
            </>
          }
        >
          <p>
            <strong>{target.name}</strong> will be removed from the menu and from
            any open baskets.
          </p>
        </Modal>
      ) : null}
    </AdminLayout>
  );
}
