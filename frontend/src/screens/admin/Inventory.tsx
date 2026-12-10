import { useState } from "preact/hooks";

import { Button } from "../../components/Button";
import { Field } from "../../components/Field";
import { Modal } from "../../components/Modal";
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
      title="Inventory"
      subtitle={`${db.inventory.length} ingredients tracked, ${lowCount} low.`}
    >
      <div class="toolbar">
        <span class="muted">Amounts are approximate and updated by hand.</span>
        <Button onClick={() => setAdding(true)} data-testid="add-inventory">
          Add ingredient
        </Button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Ingredient</th>
              <th class="align-right">Stock</th>
              <th class="align-right">Low at</th>
              <th>Status</th>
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
                      aria-label={`Reduce ${item.name}`}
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
                      aria-label={`${item.name} stock`}
                      onChange={(event) =>
                        setInventoryStock(item.id, Number(event.currentTarget.value))
                      }
                    />
                    <button
                      class="icon-btn"
                      aria-label={`Increase ${item.name}`}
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
                    aria-label={`${item.name} low threshold`}
                    onChange={(event) =>
                      setInventoryThreshold(item.id, Number(event.currentTarget.value))
                    }
                  />
                </td>
                <td>
                  {item.stock <= item.lowAt ? (
                    <span class="badge badge-cancelled">Low</span>
                  ) : (
                    <span class="badge badge-ready">OK</span>
                  )}
                </td>
                <td class="align-right">
                  <button
                    class="link-danger"
                    onClick={() => setPendingDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {adding ? (
        <Modal
          title="Add ingredient"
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
                Cancel
              </Button>
              <Button
                data-testid="inventory-save"
                onClick={() => {
                  if (!name.trim()) {
                    setError("Give the ingredient a name.");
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
                Add ingredient
              </Button>
            </>
          }
        >
          <div class="stack">
            <Field id="inventory-name" label="Name">
              <input
                id="inventory-name"
                value={name}
                onInput={(event) => setName(event.currentTarget.value)}
                placeholder="Stone-milled flour"
                data-testid="inventory-name"
              />
            </Field>
            <div class="form-row">
              <Field id="inventory-stock" label="Stock">
                <input
                  id="inventory-stock"
                  type="number"
                  min="0"
                  step="0.1"
                  value={stock}
                  onInput={(event) => setStock(Number(event.currentTarget.value))}
                />
              </Field>
              <Field id="inventory-unit" label="Unit">
                <input
                  id="inventory-unit"
                  value={unit}
                  onInput={(event) => setUnit(event.currentTarget.value)}
                />
              </Field>
            </div>
            <Field id="inventory-low" label="Low warning at">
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
          title="Delete this ingredient?"
          onClose={() => setPendingDelete(null)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setPendingDelete(null)}>
                Keep ingredient
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  deleteInventory(target.id);
                  setPendingDelete(null);
                }}
              >
                Delete ingredient
              </Button>
            </>
          }
        >
          <p>
            <strong>{target.name}</strong> will stop being tracked.
          </p>
        </Modal>
      ) : null}
    </AdminLayout>
  );
}
