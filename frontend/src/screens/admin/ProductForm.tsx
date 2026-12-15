import { useState } from "preact/hooks";

import { Button } from "../../components/Button";
import { Field } from "../../components/Field";
import { Modal } from "../../components/Modal";
import { CATEGORY_KEYS, TINT_KEYS, useT } from "../../lib/i18n";
import { photoToDataURL } from "../../lib/image";
import { navigate } from "../../lib/router";
import { deleteProduct, saveProduct, useDB } from "../../lib/store";
import { CATEGORIES, TINTS, type Category, type Tint } from "../../types";
import { AdminLayout } from "../../layout/AdminLayout";
import { NotFound } from "../NotFound";

export function ProductForm({ id }: { id?: string }) {
  const db = useDB();
  const t = useT();
  const existing = id ? db.products.find((product) => product.id === id) : undefined;

  const [name, setName] = useState(existing?.name ?? "");
  const [category, setCategory] = useState<Category>(
    existing?.category ?? "Sourdough",
  );
  const [description, setDescription] = useState(existing?.description ?? "");
  const [image, setImage] = useState(existing?.image ?? "");
  const [imageError, setImageError] = useState("");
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
      setError(t("admin.form.errName"));
      return;
    }
    if (price <= 0) {
      setError(t("admin.form.errPrice"));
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
      image,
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
      title={
        existing ? t("admin.form.editTitle") : t("admin.form.newTitle")
      }
      subtitle={
        existing
          ? t("admin.form.editSubtitle")
          : t("admin.form.newSubtitle")
      }
    >
      <a class="back-link" href="#/admin/products">
        {t("admin.form.back")}
      </a>

      <form
        class="panel"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        <div class="form-grid">
          <Field id="product-name" label={t("admin.form.name")}>
            <input
              id="product-name"
              value={name}
              onInput={(event) => setName(event.currentTarget.value)}
              placeholder={t("admin.form.namePlaceholder")}
              data-testid="product-name"
            />
          </Field>

          <Field id="product-category" label={t("admin.form.category")}>
            <select
              id="product-category"
              value={category}
              onChange={(event) =>
                setCategory(event.currentTarget.value as Category)
              }
            >
              {CATEGORIES.map((value) => (
                <option key={value} value={value}>
                  {t(CATEGORY_KEYS[value])}
                </option>
              ))}
            </select>
          </Field>

          <Field id="product-price" label={t("admin.form.price")}>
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

          <Field id="product-stock" label={t("admin.form.stock")}>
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

          <Field id="product-tint" label={t("admin.form.tint")}>
            <select
              id="product-tint"
              value={tint}
              onChange={(event) => setTint(event.currentTarget.value as Tint)}
            >
              {TINTS.map((value) => (
                <option key={value} value={value}>
                  {t(TINT_KEYS[value])}
                </option>
              ))}
            </select>
          </Field>

          <Field
            id="product-allergens"
            label={t("admin.form.allergens")}
            hint={t("admin.form.allergensHint")}
          >
            <input
              id="product-allergens"
              value={allergens}
              onInput={(event) => setAllergens(event.currentTarget.value)}
              placeholder={t("admin.form.allergensPlaceholder")}
            />
          </Field>
        </div>

        <Field id="product-description" label={t("admin.form.description")}>
          <textarea
            id="product-description"
            rows={3}
            value={description}
            onInput={(event) => setDescription(event.currentTarget.value)}
            data-testid="product-description"
          />
        </Field>

        <div class="field">
          <label for="product-image">{t("admin.form.image")}</label>
          <div class="image-field">
            <div class="image-preview-box">
              {image ? (
                <img
                  class="image-preview"
                  src={image}
                  alt={t("admin.form.previewAlt")}
                />
              ) : (
                <span class="image-empty">JPG / PNG</span>
              )}
            </div>
            <div class="image-actions">
              <label class="btn btn-secondary btn-sm" for="product-image">
                {image ? t("admin.form.changeImage") : t("admin.form.chooseImage")}
              </label>
              <input
                id="product-image"
                class="visually-hidden"
                type="file"
                accept="image/*"
                data-testid="product-image"
                onChange={async (event) => {
                  const input = event.currentTarget;
                  const file = input.files?.[0];
                  if (!file) {
                    return;
                  }
                  setImageError("");
                  try {
                    setImage(await photoToDataURL(file));
                  } catch (error) {
                    const reason = error instanceof Error ? error.message : "";
                    setImageError(
                      reason === "not-an-image"
                        ? t("admin.form.imageType")
                        : reason === "too-large"
                          ? t("admin.form.imageTooBig")
                          : t("admin.form.imageError"),
                    );
                  } finally {
                    input.value = "";
                  }
                }}
              />
              {image ? (
                <button
                  type="button"
                  class="link-danger"
                  onClick={() => {
                    setImage("");
                    setImageError("");
                  }}
                  data-testid="product-image-remove"
                >
                  {t("admin.form.removeImage")}
                </button>
              ) : null}
              <p class="field-hint">{t("admin.form.imageHint")}</p>
            </div>
          </div>
          {imageError ? <p class="form-error">{imageError}</p> : null}
        </div>

        <div class="check-row">
          <label class="check">
            <input
              type="checkbox"
              checked={featured}
              onChange={(event) => setFeatured(event.currentTarget.checked)}
            />
            {t("admin.form.featured")}
          </label>
          <label class="check">
            <input
              type="checkbox"
              checked={available}
              onChange={(event) => setAvailable(event.currentTarget.checked)}
            />
            {t("admin.form.available")}
          </label>
        </div>

        {error ? <p class="form-error">{error}</p> : null}

        <div class="form-actions">
          <Button type="submit" data-testid="product-save">
            {t("admin.form.save")}
          </Button>
          <a class="btn btn-secondary" href="#/admin/products">
            {t("admin.form.cancel")}
          </a>
          {existing ? (
            <Button
              type="button"
              variant="danger"
              onClick={() => setConfirmDelete(true)}
            >
              {t("admin.form.delete")}
            </Button>
          ) : null}
        </div>
      </form>

      {existing && confirmDelete ? (
        <Modal
          title={t("admin.products.deleteTitle")}
          onClose={() => setConfirmDelete(false)}
          actions={
            <>
              <Button
                variant="secondary"
                onClick={() => setConfirmDelete(false)}
              >
                {t("admin.products.keep")}
              </Button>
              <Button
                variant="danger"
                data-testid="confirm-delete"
                onClick={async () => {
                  await deleteProduct(existing.id);
                  navigate("/admin/products");
                }}
              >
                {t("admin.products.deleteBtn")}
              </Button>
            </>
          }
        >
          <p>{t("admin.form.deleteBody", { name: existing.name })}</p>
        </Modal>
      ) : null}
    </AdminLayout>
  );
}
