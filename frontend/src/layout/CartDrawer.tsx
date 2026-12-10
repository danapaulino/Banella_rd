import { useEffect, useState } from "preact/hooks";

import { Artwork } from "../components/Artwork";
import { Button } from "../components/Button";
import { EmptyState } from "../components/EmptyState";
import { Field } from "../components/Field";
import { money, todayISO } from "../lib/format";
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
      setError("Please add your name, email, and phone.");
      return;
    }
    if (!pickupDate || !pickupTime) {
      setError("Please choose a pickup date and time.");
      return;
    }
    if (items.length === 0) {
      setError("Your order is empty.");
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
      setError("We could not save your order. Please try again.");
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
        aria-label="Your order"
        data-testid="cart-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <header class="drawer-head">
          <div>
            <p class="eyebrow">Your order</p>
            <h2>Basket</h2>
          </div>
          <button class="icon-btn" aria-label="Close basket" onClick={onClose}>
            ×
          </button>
        </header>

        {step === "cart" ? (
          <div class="drawer-body">
            {items.length === 0 ? (
              <EmptyState title="Your basket is empty">
                Add a loaf or a sweet bake from the menu.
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
                        <p class="muted">{money(product.price)} each</p>
                        <div class="qty-control">
                          <button
                            class="icon-btn"
                            aria-label={`Decrease ${product.name}`}
                            onClick={() => setCartQty(product.id, qty - 1)}
                          >
                            −
                          </button>
                          <span aria-live="polite">{qty}</span>
                          <button
                            class="icon-btn"
                            aria-label={`Increase ${product.name}`}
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
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div class="cart-total">
                  <span>Total</span>
                  <strong>{money(total)}</strong>
                </div>

                {db.settings.orderingOpen ? (
                  <Button block onClick={() => setStep("details")} data-testid="cart-checkout">
                    Continue to pickup
                  </Button>
                ) : (
                  <p class="notice notice-warm">
                    Ordering is paused right now. Please check back soon.
                  </p>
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
              <Field id="checkout-name" label="Full name">
                <input
                  id="checkout-name"
                  value={customer}
                  onInput={(event) => setCustomer(event.currentTarget.value)}
                  placeholder="Maya Ellis"
                  data-testid="checkout-name"
                />
              </Field>
              <Field id="checkout-email" label="Email">
                <input
                  id="checkout-email"
                  type="email"
                  value={email}
                  onInput={(event) => setEmail(event.currentTarget.value)}
                  placeholder="you@example.com"
                  data-testid="checkout-email"
                />
              </Field>
              <Field id="checkout-phone" label="Phone">
                <input
                  id="checkout-phone"
                  value={phone}
                  onInput={(event) => setPhone(event.currentTarget.value)}
                  placeholder="+1 (555) 000-0000"
                  data-testid="checkout-phone"
                />
              </Field>
              <div class="form-row">
                <Field id="checkout-date" label="Pickup date">
                  <input
                    id="checkout-date"
                    type="date"
                    value={pickupDate}
                    min={todayISO()}
                    onInput={(event) => setPickupDate(event.currentTarget.value)}
                    data-testid="checkout-date"
                  />
                </Field>
                <Field id="checkout-time" label="Pickup time">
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
              <Field id="checkout-notes" label="Notes" hint="Optional. Allergies, slicing, gift box.">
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
                  Back
                </Button>
                <Button type="submit" data-testid="checkout-submit" disabled={busy}>
                  {busy ? "Placing order…" : `Place order · ${money(total)}`}
                </Button>
              </div>
            </form>
          </div>
        ) : null}

        {step === "done" ? (
          <div class="drawer-body">
            <div class="confirmation">
              <p class="eyebrow">Order received</p>
              <h2>Thank you.</h2>
              <p>
                Your order <strong>{createdCode}</strong> is in. We will have it
                ready for pickup.
              </p>
              <p class="muted">{db.settings.pickupNote}</p>
              <Button block onClick={onClose}>
                Back to the bakery
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
