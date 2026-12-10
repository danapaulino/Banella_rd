import { useEffect, useState } from "preact/hooks";

import { Artwork } from "../components/Artwork";
import { Button } from "../components/Button";
import { EmptyState } from "../components/EmptyState";
import { Field } from "../components/Field";
import { money, todayISO } from "../lib/format";
import { useT } from "../lib/i18n";
import {
  clearCart,
  createOrder,
  setCartQty,
  useCart,
  useDB,
} from "../lib/store";
import type { Product } from "../types";

const PICKUP_TIMES = ["09:00", "10:00", "16:00", "17:00"];

export function CartDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const db = useDB();
  const cart = useCart();
  const t = useT();
  const [step, setStep] = useState<"cart" | "details" | "done">("cart");
  const [customer, setCustomer] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupDate, setPickupDate] = useState(todayISO());
  const [pickupTime, setPickupTime] = useState("09:00");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [createdCode, setCreatedCode] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      setStep("cart");
      setError("");
    }
  }, [open]);

  const items = cart
    .map((item) => {
      const product = db.products.find((entry) => entry.id === item.productId);
      return product ? { product, qty: item.qty } : null;
    })
    .filter((item): item is { product: Product; qty: number } => item !== null);

  const total = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  if (!open) {
    return null;
  }

  const placeOrder = async () => {
    if (!customer.trim() || !email.trim() || !phone.trim()) {
      setError(t("cart.errFields"));
      return;
    }
    if (!pickupDate || !pickupTime) {
      setError(t("cart.errPickup"));
      return;
    }
    if (items.length === 0) {
      setError(t("cart.errEmpty"));
      return;
    }

    setError("");
    setBusy(true);
    const order = await createOrder({
      customer: customer.trim(),
      email: email.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      pickupDate,
      pickupTime,
      items: items.map(({ product, qty }) => ({
        productId: product.id,
        name: product.name,
        qty,
        price: product.price,
      })),
    });
    setBusy(false);

    if (!order) {
      setError(t("cart.errSave"));
      return;
    }

    setCreatedCode(order.code);
    clearCart();
    setStep("done");
  };

  return (
    <div class="drawer-backdrop" onClick={onClose}>
      <div
        class="drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t("cart.eyebrow")}
        data-testid="cart-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <header class="drawer-head">
          <div>
            <p class="eyebrow">{t("cart.eyebrow")}</p>
            <h2>{t("cart.title")}</h2>
          </div>
          <button class="icon-btn" aria-label={t("cart.close")} onClick={onClose}>
            ×
          </button>
        </header>

        {step === "cart" ? (
          <div class="drawer-body">
            {items.length === 0 ? (
              <EmptyState title={t("cart.emptyTitle")}>
                {t("cart.emptyBody")}
              </EmptyState>
            ) : (
              <>
                <ul class="cart-list">
                  {items.map(({ product, qty }) => (
                    <li class="cart-item" key={product.id}>
                      <div class="cart-item-art">
                        <Artwork tint={product.tint} label={product.name} />
                      </div>
                      <div class="cart-item-main">
                        <p class="cart-item-name">{product.name}</p>
                        <p class="muted">
                          {t("cart.each", { price: money(product.price) })}
                        </p>
                        <div class="qty-control">
                          <button
                            class="icon-btn"
                            aria-label={t("cart.decrease", { name: product.name })}
                            onClick={() => setCartQty(product.id, qty - 1)}
                          >
                            −
                          </button>
                          <span aria-live="polite">{qty}</span>
                          <button
                            class="icon-btn"
                            aria-label={t("cart.increase", { name: product.name })}
                            onClick={() => setCartQty(product.id, qty + 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div class="cart-item-side">
                        <span class="price">{money(product.price * qty)}</span>
                        <button
                          class="link-danger"
                          onClick={() => setCartQty(product.id, 0)}
                        >
                          {t("cart.remove")}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div class="cart-total">
                  <span>{t("cart.total")}</span>
                  <strong>{money(total)}</strong>
                </div>

                {db.settings.orderingOpen ? (
                  <Button block onClick={() => setStep("details")} data-testid="cart-checkout">
                    {t("cart.continue")}
                  </Button>
                ) : (
                  <p class="notice notice-warm">{t("cart.paused")}</p>
                )}
              </>
            )}
          </div>
        ) : null}

        {step === "details" ? (
          <div class="drawer-body">
            <form
              class="stack"
              onSubmit={(event) => {
                event.preventDefault();
                void placeOrder();
              }}
            >
              <Field id="checkout-name" label={t("cart.name")}>
                <input
                  id="checkout-name"
                  value={customer}
                  onInput={(event) => setCustomer(event.currentTarget.value)}
                  placeholder="Maya Ellis"
                  data-testid="checkout-name"
                />
              </Field>
              <Field id="checkout-email" label={t("cart.email")}>
                <input
                  id="checkout-email"
                  type="email"
                  value={email}
                  onInput={(event) => setEmail(event.currentTarget.value)}
                  placeholder="you@example.com"
                  data-testid="checkout-email"
                />
              </Field>
              <Field id="checkout-phone" label={t("cart.phone")}>
                <input
                  id="checkout-phone"
                  value={phone}
                  onInput={(event) => setPhone(event.currentTarget.value)}
                  placeholder="+1 (555) 000-0000"
                  data-testid="checkout-phone"
                />
              </Field>
              <div class="form-row">
                <Field id="checkout-date" label={t("cart.date")}>
                  <input
                    id="checkout-date"
                    type="date"
                    value={pickupDate}
                    min={todayISO()}
                    onInput={(event) => setPickupDate(event.currentTarget.value)}
                    data-testid="checkout-date"
                  />
                </Field>
                <Field id="checkout-time" label={t("cart.time")}>
                  <select
                    id="checkout-time"
                    value={pickupTime}
                    onChange={(event) => setPickupTime(event.currentTarget.value)}
                    data-testid="checkout-time"
                  >
                    {PICKUP_TIMES.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field
                id="checkout-notes"
                label={t("cart.notes")}
                hint={t("cart.notesHint")}
              >
                <textarea
                  id="checkout-notes"
                  rows={2}
                  value={notes}
                  onInput={(event) => setNotes(event.currentTarget.value)}
                  data-testid="checkout-notes"
                />
              </Field>

              {error ? <p class="form-error">{error}</p> : null}

              <div class="drawer-actions">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setStep("cart")}
                >
                  {t("cart.back")}
                </Button>
                <Button type="submit" data-testid="checkout-submit" disabled={busy}>
                  {busy
                    ? t("cart.placing")
                    : t("cart.place", { total: money(total) })}
                </Button>
              </div>
            </form>
          </div>
        ) : null}

        {step === "done" ? (
          <div class="drawer-body">
            <div class="confirmation">
              <p class="eyebrow">{t("cart.received")}</p>
              <h2>{t("cart.thanks")}</h2>
              <p>
                {t("cart.confirmBefore")} <strong>{createdCode}</strong>{" "}
                {t("cart.confirmAfter")}
              </p>
              <p class="muted">{db.settings.pickupNote}</p>
              <Button block onClick={onClose}>
                {t("cart.backToBakery")}
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
