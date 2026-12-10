import { useState } from "preact/hooks";

import { Button } from "../../components/Button";
import { Field } from "../../components/Field";
import { Modal } from "../../components/Modal";
import { StatusBadge } from "../../components/StatusBadge";
import {
  formatLongDate,
  money,
  timeLabel,
  todayISO,
} from "../../lib/format";
import { navigate } from "../../lib/router";
import {
  deleteOrder,
  setOrderStatus,
  updateOrder,
  useDB,
} from "../../lib/store";
import { AdminLayout } from "../../layout/AdminLayout";
import { NotFound } from "../NotFound";

const TIME_OPTIONS = ["09:00", "10:00", "11:00", "16:00", "17:00", "18:00"];

export function OrderDetail({ id }: { id: string }) {
  const db = useDB();
  const order = db.orders.find((item) => item.id === id);
  const [notes, setNotes] = useState(order?.notes ?? "");
  const [pickupDate, setPickupDate] = useState(order?.pickupDate ?? todayISO());
  const [pickupTime, setPickupTime] = useState(order?.pickupTime ?? "09:00");
  const [message, setMessage] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!order) {
    return <NotFound />;
  }

  const nextAction =
    order.status === "new"
      ? { label: "Confirm order", status: "confirmed" as const }
      : order.status === "confirmed"
        ? { label: "Mark ready", status: "ready" as const }
        : order.status === "ready"
          ? { label: "Complete order", status: "completed" as const }
          : null;

  const canCancel = order.status !== "completed" && order.status !== "cancelled";

  return (
    <AdminLayout title={order.code} subtitle={`Placed for ${order.customer}.`}>
      <a class="back-link" href="#/admin/orders">
        ← Back to orders
      </a>

      <div class="detail-head">
        <div>
          <StatusBadge status={order.status} />
          <p class="muted">
            Created {new Date(order.createdAt).toLocaleDateString("en-US")}
          </p>
        </div>
        <div class="detail-head-actions">
          {nextAction ? (
            <Button
              onClick={() => {
                setOrderStatus(order.id, nextAction.status);
                setMessage(`Order marked ${nextAction.status}.`);
              }}
              data-testid="order-next-status"
            >
              {nextAction.label}
            </Button>
          ) : null}
          {canCancel ? (
            <Button
              variant="secondary"
              onClick={() => {
                setOrderStatus(order.id, "cancelled");
                setMessage("Order cancelled.");
              }}
            >
              Cancel order
            </Button>
          ) : null}
          <Button variant="danger" onClick={() => setConfirmDelete(true)}>
            Delete
          </Button>
        </div>
      </div>

      {message ? (
        <p class="notice notice-sage" role="status">
          {message}
        </p>
      ) : null}

      <div class="split split-top">
        <section class="panel">
          <h2>Order</h2>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th class="align-right">Qty</th>
                  <th class="align-right">Price</th>
                  <th class="align-right">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={`${item.productId}-${item.name}`}>
                    <td>{item.name}</td>
                    <td class="align-right">{item.qty}</td>
                    <td class="align-right">{money(item.price)}</td>
                    <td class="align-right">{money(item.price * item.qty)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3} class="align-right">
                    Total
                  </td>
                  <td class="align-right cell-strong">{money(order.total)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div class="order-customer">
            <h3>Customer</h3>
            <p>{order.customer}</p>
            <p class="muted">{order.email}</p>
            <p class="muted">{order.phone}</p>
          </div>
        </section>

        <section class="panel">
          <h2>Pickup and notes</h2>
          <div class="form-row">
            <Field id="order-date" label="Pickup date">
              <input
                id="order-date"
                type="date"
                value={pickupDate}
                onInput={(event) => setPickupDate(event.currentTarget.value)}
              />
            </Field>
            <Field id="order-time" label="Pickup time">
              <select
                id="order-time"
                value={pickupTime}
                onChange={(event) => setPickupTime(event.currentTarget.value)}
              >
                {TIME_OPTIONS.map((time) => (
                  <option key={time} value={time}>
                    {timeLabel(time)}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              updateOrder(order.id, { pickupDate, pickupTime });
              setMessage("Pickup details saved.");
            }}
          >
            Save pickup
          </Button>

          <p class="muted pickup-summary">
            Current: {formatLongDate(order.pickupDate)} at{" "}
            {timeLabel(order.pickupTime)}
          </p>

          <Field id="order-notes" label="Notes">
            <textarea
              id="order-notes"
              rows={4}
              value={notes}
              onInput={(event) => setNotes(event.currentTarget.value)}
            />
          </Field>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              updateOrder(order.id, { notes });
              setMessage("Notes saved.");
            }}
          >
            Save notes
          </Button>

          {order.notes ? (
            <p class="muted pickup-summary">
              Customer note: “{order.notes}”
            </p>
          ) : null}
        </section>
      </div>

      {confirmDelete ? (
        <Modal
          title="Delete this order?"
          onClose={() => setConfirmDelete(false)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setConfirmDelete(false)}>
                Keep order
              </Button>
              <Button
                variant="danger"
                data-testid="confirm-delete"
                onClick={async () => {
                  await deleteOrder(order.id);
                  navigate("/admin/orders");
                }}
              >
                Delete order
              </Button>
            </>
          }
        >
          <p>
            This removes {order.code} for {order.customer}. It cannot be undone
            in the demo.
          </p>
        </Modal>
      ) : null}
    </AdminLayout>
  );
}
