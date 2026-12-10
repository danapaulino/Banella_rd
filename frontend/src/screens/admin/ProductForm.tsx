import { useState } from "preact/hooks";

import { Button } from "../../components/Button";
import { Field } from "../../components/Field";
import { Modal } from "../../components/Modal";
import { navigate } from "../../lib/router";
import { deleteProduct, saveProduct, useDB } from "../../lib/store";
import { CATEGORIES, TINTS, type Category, type Tint } from "../../types";
import { AdminLayout } from "../../layout/AdminLayout";
import { NotFound } from "../NotFound";

export function ProductForm({ id }: { id?: string }) {
  const db = useDB();
  const existing = id ? db.products.find((product) => product.id === id) : undefined;

  const [name, setName] = useState(existing?.name ?? "");
  const [category, setCategory] = useState<Category>(
    existing?.category ?? "Sourdough",
  );
  const [description, setDescription] = useState(existing?.description ?? "");
  const [price, setPrice] = useState(existing?.price ?? 0);
  const [stock, setStock] = useState(existing?.stock ?? 0);
  const [tint, setTint] = useState<Tint>(existing?.tint ?? "sage");
  const [allergens, setAllergens] = useState(existing?.allergens.join(", ") ?? "");
  const [featured, setFeatured] = useState(existing?.featured ?? false);
  const [available, setAvailable] = useState(existing?.available ?? true);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (id && !existing) {
    return <NotFound />;
  }

  const submit = async () => {
    if (!name.trim()) {
      setError("Give the product a name.");
      return;
    }
    if (price <= 0) {
      setError("Price must be more than zero.");
      return;
    }

    setError("");
    await saveProduct({
      id: existing?.id,
      name: name.trim(),
      category,
      description: description.trim(),
      price,
      stock: Math.max(0, Math.round(stock)),
      tint,
      allergens: allergens
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      featured,
      available,
    });

    navigate("/admin/products");
  };

  return (
    <AdminLayout
      title={existing ? "Edit product" : "New product"}
      subtitle={
        existing
          ? "Update what customers see on the menu."
          : "Add a bake to the menu."
      }
    >
      <a class="back-link" href="#/admin/products">
        ← Back to products
      </a>

      <form
        class="panel"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <div class="form-grid">
          <Field id="product-name" label="Name">
            <input
              id="product-name"
              value={name}
              onInput={(event) => setName(event.currentTarget.value)}
              placeholder="Country Sourdough"
              data-testid="product-name"
            />
          </Field>

          <Field id="product-category" label="Category">
            <select
              id="product-category"
              value={category}
              onChange={(event) =>
                setCategory(event.currentTarget.value as Category)
              }
            >
              {CATEGORIES.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </Field>

          <Field id="product-price" label="Price (USD)">
            <input
              id="product-price"
              type="number"
              min="0"
              step="0.01"
              value={price}
              onInput={(event) => setPrice(Number(event.currentTarget.value))}
              data-testid="product-price"
            />
          </Field>

          <Field id="product-stock" label="Stock">
            <input
              id="product-stock"
              type="number"
              min="0"
              step="1"
              value={stock}
              onInput={(event) => setStock(Number(event.currentTarget.value))}
              data-testid="product-stock"
            />
          </Field>

          <Field id="product-tint" label="Artwork tint">
            <select
              id="product-tint"
              value={tint}
              onChange={(event) => setTint(event.currentTarget.value as Tint)}
            >
              {TINTS.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </Field>

          <Field
            id="product-allergens"
            label="Allergens"
            hint="Separate with commas. Leave empty for none."
          >
            <input
              id="product-allergens"
              value={allergens}
              onInput={(event) => setAllergens(event.currentTarget.value)}
              placeholder="Gluten, Dairy"
            />
          </Field>
        </div>

        <Field id="product-description" label="Description">
          <textarea
            id="product-description"
            rows={3}
            value={description}
            onInput={(event) => setDescription(event.currentTarget.value)}
            data-testid="product-description"
          />
        </Field>

        <div class="check-row">
          <label class="check">
            <input
              type="checkbox"
              checked={featured}
              onChange={(event) => setFeatured(event.currentTarget.checked)}
            />
            Featured on the home page
          </label>
          <label class="check">
            <input
              type="checkbox"
              checked={available}
              onChange={(event) => setAvailable(event.currentTarget.checked)}
            />
            Available to order
          </label>
        </div>

        {error ? <p class="form-error">{error}</p> : null}

        <div class="form-actions">
          <Button type="submit" data-testid="product-save">
            Save product
          </Button>
          <a class="btn btn-secondary" href="#/admin/products">
            Cancel
          </a>
          {existing ? (
            <Button
              type="button"
              variant="danger"
              onClick={() => setConfirmDelete(true)}
            >
              Delete
            </Button>
          ) : null}
        </div>
      </form>

      {existing && confirmDelete ? (
        <Modal
          title="Delete this product?"
          onClose={() => setConfirmDelete(false)}
          actions={
            <>
              <Button
                variant="secondary"
                onClick={() => setConfirmDelete(false)}
              >
                Keep product
              </Button>
              <Button
                variant="danger"
                data-testid="confirm-delete"
                onClick={async () => {
                  await deleteProduct(existing.id);
                  navigate("/admin/products");
                }}
              >
                Delete product
              </Button>
            </>
          }
        >
          <p>
            <strong>{existing.name}</strong> will be removed from the menu.
          </p>
        </Modal>
      ) : null}
    </AdminLayout>
  );
}
