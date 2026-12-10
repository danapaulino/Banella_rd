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
import { STATUS_KEYS, useT } from "../../lib/i18n";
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
  const t = useT();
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
      ? { label: t("admin.order.confirm"), status: "confirmed" as const }
      : order.status === "confirmed"
        ? { label: t("admin.order.ready"), status: "ready" as const }
        : order.status === "ready"
          ? { label: t("admin.order.complete"), status: "completed" as const }
          : null;

  const canCancel = order.status !== "completed" && order.status !== "cancelled";

  return (
    <AdminLayout
      title={order.code}
      subtitle={t("admin.order.subtitle", { customer: order.customer })}
    >
      <a class="back-link" href="#/admin/orders">
        {t("admin.order.back")}
      </a>

      <div class="detail-head">
        <div>
          <StatusBadge status={order.status} />
          <p class="muted">
            {t("admin.order.created", {
              date: new Date(order.createdAt).toLocaleDateString("es-ES"),
            })}
          </p>
        </div>
        <div class="detail-head-actions">
          {nextAction ? (
            <Button
              onClick={() => {
                setOrderStatus(order.id, nextAction.status);
                setMessage(
                  t("admin.order.marked", {
                    status: t(STATUS_KEYS[nextAction.status]),
                  }),
                );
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
                setMessage(t("admin.order.cancelledMsg"));
              }}
            >
              {t("admin.order.cancel")}
            </Button>
          ) : null}
          <Button variant="danger" onClick={() => setConfirmDelete(true)}>
            {t("admin.order.delete")}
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
          <h2>{t("admin.order.title")}</h2>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>{t("table.item")}</th>
                  <th class="align-right">{t("table.qty")}</th>
                  <th class="align-right">{t("table.price")}</th>
                  <th class="align-right">{t("table.subtotal")}</th>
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
                    {t("table.total")}
                  </td>
                  <td class="align-right cell-strong">{money(order.total)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div class="order-customer">
            <h3>{t("admin.order.customer")}</h3>
            <p>{order.customer}</p>
            <p class="muted">{order.email}</p>
            <p class="muted">{order.phone}</p>
          </div>
        </section>

        <section class="panel">
          <h2>{t("admin.order.pickupNotes")}</h2>
          <div class="form-row">
            <Field id="order-date" label={t("admin.order.pickupDate")}>
              <input
                id="order-date"
                type="date"
                value={pickupDate}
                onInput={(event) => setPickupDate(event.currentTarget.value)}
              />
            </Field>
            <Field id="order-time" label={t("admin.order.pickupTime")}>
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
              setMessage(t("admin.order.pickupSaved"));
            }}
          >
            {t("admin.order.savePickup")}
          </Button>

          <p class="muted pickup-summary">
            {t("admin.order.current", {
              date: formatLongDate(order.pickupDate),
              time: timeLabel(order.pickupTime),
            })}
          </p>

          <Field id="order-notes" label={t("admin.order.notes")}>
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
              setMessage(t("admin.order.notesSaved"));
            }}
          >
            {t("admin.order.saveNotes")}
          </Button>

          {order.notes ? (
            <p class="muted pickup-summary">
              {t("admin.order.customerNote", { note: order.notes })}
            </p>
          ) : null}
        </section>
      </div>

      {confirmDelete ? (
        <Modal
          title={t("admin.order.deleteTitle")}
          onClose={() => setConfirmDelete(false)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setConfirmDelete(false)}>
                {t("admin.order.keep")}
              </Button>
              <Button
                variant="danger"
                data-testid="confirm-delete"
                onClick={async () => {
                  await deleteOrder(order.id);
                  navigate("/admin/orders");
                }}
              >
                {t("admin.order.deleteBtn")}
              </Button>
            </>
          }
        >
          <p>
            {t("admin.order.deleteBody", {
              code: order.code,
              customer: order.customer,
            })}
          </p>
        </Modal>
      ) : null}
    </AdminLayout>
  );
}
