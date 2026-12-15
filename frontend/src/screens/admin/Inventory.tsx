import { useState } from "preact/hooks";

import { Button } from "../../components/Button";
import { Field } from "../../components/Field";
import { Modal } from "../../components/Modal";
import { useT } from "../../lib/i18n";
import {
  adjustInventory,
  deleteInventory,
  saveInventory,
  setInventoryStock,
  setInventoryThreshold,
  useDB,
} from "../../lib/store";
import { AdminLayout } from "../../layout/AdminLayout";

export function Inventory() {
  const db = useDB();
  const t = useT();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("kg");
  const [stock, setStock] = useState(0);
  const [lowAt, setLowAt] = useState(0);
  const [error, setError] = useState("");
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  const target = pendingDelete
    ? db.inventory.find((item) => item.id === pendingDelete)
    : undefined;
  const lowCount = db.inventory.filter((item) => item.stock <= item.lowAt).length;

  return (
    <AdminLayout
      title={t("admin.inv.title")}
      subtitle={t("admin.inv.subtitle", {
        count: db.inventory.length,
        low: lowCount,
      })}
    >
      <div class="toolbar">
        <span class="muted">{t("admin.inv.note")}</span>
        <Button onClick={() => setAdding(true)} data-testid="add-inventory">
          {t("admin.inv.add")}
        </Button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>{t("table.ingredient")}</th>
              <th class="align-right">{t("table.stock")}</th>
              <th class="align-right">{t("table.lowAt")}</th>
              <th>{t("table.status")}</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {db.inventory.map((item) => (
              <tr key={item.id} data-testid="inventory-row">
                <td class="cell-strong">{item.name}</td>
                <td class="align-right">
                  <div class="stock-control">
                    <button
                      class="icon-btn"
                      aria-label={t("admin.inv.reduce", { name: item.name })}
                      onClick={() => adjustInventory(item.id, -0.5)}
                    >
                      −
                    </button>
                    <input
                      class="input-compact"
                      type="number"
                      min="0"
                      step="0.1"
                      value={item.stock}
                      aria-label={t("admin.inv.stockLabel", { name: item.name })}
                      onChange={(event) =>
                        setInventoryStock(item.id, Number(event.currentTarget.value))
                      }
                    />
                    <button
                      class="icon-btn"
                      aria-label={t("admin.inv.increase", { name: item.name })}
                      onClick={() => adjustInventory(item.id, 0.5)}
                    >
                      +
                    </button>
                    <span class="muted">{item.unit}</span>
                  </div>
                </td>
                <td class="align-right">
                  <input
                    class="input-compact"
                    type="number"
                    min="0"
                    step="0.1"
                    value={item.lowAt}
                    aria-label={t("admin.inv.lowLabel", { name: item.name })}
                    onChange={(event) =>
                      setInventoryThreshold(item.id, Number(event.currentTarget.value))
                    }
                  />
                </td>
                <td>
                  {item.stock <= item.lowAt ? (
                    <span class="badge badge-cancelled">{t("admin.inv.low")}</span>
                  ) : (
                    <span class="badge badge-ready">{t("admin.inv.ok")}</span>
                  )}
                </td>
                <td class="align-right">
                  <button
                    class="link-danger"
                    onClick={() => setPendingDelete(item.id)}
                  >
                    {t("admin.inv.delete")}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {adding ? (
        <Modal
          title={t("admin.inv.addTitle")}
          onClose={() => {
            setAdding(false);
            setError("");
          }}
          actions={
            <>
              <Button
                variant="secondary"
                onClick={() => {
                  setAdding(false);
                  setError("");
                }}
              >
                {t("admin.form.cancel")}
              </Button>
              <Button
                data-testid="inventory-save"
                onClick={() => {
                  if (!name.trim()) {
                    setError(t("admin.inv.errName"));
                    return;
                  }
                  saveInventory({
                    name: name.trim(),
                    unit: unit.trim() || "kg",
                    stock: Math.max(0, stock),
                    lowAt: Math.max(0, lowAt),
                  });
                  setName("");
                  setUnit("kg");
                  setStock(0);
                  setLowAt(0);
                  setError("");
                  setAdding(false);
                }}
              >
                {t("admin.inv.add")}
              </Button>
            </>
          }
        >
          <div class="stack">
            <Field id="inventory-name" label={t("admin.inv.name")}>
              <input
                id="inventory-name"
                value={name}
                onInput={(event) => setName(event.currentTarget.value)}
                placeholder={t("admin.inv.namePlaceholder")}
                data-testid="inventory-name"
              />
            </Field>
            <div class="form-row">
              <Field id="inventory-stock" label={t("admin.inv.stock")}>
                <input
                  id="inventory-stock"
                  type="number"
                  min="0"
                  step="0.1"
                  value={stock}
                  onInput={(event) => setStock(Number(event.currentTarget.value))}
                />
              </Field>
              <Field id="inventory-unit" label={t("admin.inv.unit")}>
                <input
                  id="inventory-unit"
                  value={unit}
                  onInput={(event) => setUnit(event.currentTarget.value)}
                />
              </Field>
            </div>
            <Field id="inventory-low" label={t("admin.inv.lowWarning")}>
              <input
                id="inventory-low"
                type="number"
                min="0"
                step="0.1"
                value={lowAt}
                onInput={(event) => setLowAt(Number(event.currentTarget.value))}
              />
            </Field>
            {error ? <p class="form-error">{error}</p> : null}
          </div>
        </Modal>
      ) : null}

      {target ? (
        <Modal
          title={t("admin.inv.deleteTitle")}
          onClose={() => setPendingDelete(null)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setPendingDelete(null)}>
                {t("admin.inv.keep")}
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  deleteInventory(target.id);
                  setPendingDelete(null);
                }}
              >
                {t("admin.inv.deleteBtn")}
              </Button>
            </>
          }
        >
          <p>{t("admin.inv.deleteBody", { name: target.name })}</p>
        </Modal>
      ) : null}
    </AdminLayout>
  );
}
