import { useEffect, useState } from "preact/hooks";

import type {
  CartItem,
  DB,
  InventoryItem,
  Order,
  OrderStatus,
  PickupSlot,
  Product,
  Settings,
} from "../types";
import { createSeed } from "./seed";

const DB_KEY = "banella.db.v1";
const SESSION_KEY = "banella.session.v1";
const CART_KEY = "banella.cart.v1";

export const DEMO_EMAIL = "demo@example.com";
export const DEMO_PASSWORD = "demo1234";

type Listener = () => void;
const listeners = new Set<Listener>();

function notify(): void {
  listeners.forEach((listener) => listener());
}

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be unavailable in private mode. The app still works in memory.
  }
}

let db: DB = readJSON<DB | null>(DB_KEY, null) ?? createSeed();
writeJSON(DB_KEY, db);

let session: string | null = readJSON<string | null>(SESSION_KEY, null);
let cart: CartItem[] = readJSON<CartItem[]>(CART_KEY, []);

function commit(next: DB): void {
  db = next;
  writeJSON(DB_KEY, db);
  notify();
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function nextOrderCode(orders: Order[]): string {
  const numbers = orders
    .map((order) => Number(order.code.replace(/\D/g, "")))
    .filter((value) => Number.isFinite(value));
  const next = numbers.length > 0 ? Math.max(...numbers) + 1 : 1001;
  return `BAN-${next}`;
}

function persistCart(): void {
  writeJSON(CART_KEY, cart);
}

function persistSession(): void {
  writeJSON(SESSION_KEY, session);
}

export function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getDB(): DB {
  return db;
}

export function getCart(): CartItem[] {
  return cart;
}

export function getSession(): string | null {
  return session;
}

export function login(email: string, password: string): boolean {
  const ok =
    email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;
  if (ok) {
    session = DEMO_EMAIL;
    persistSession();
    notify();
  }
  return ok;
}

export function logout(): void {
  session = null;
  persistSession();
  notify();
}

export type ProductInput = Omit<Product, "id"> & { id?: string };

export function saveProduct(input: ProductInput): string {
  const { id, ...rest } = input;
  if (id) {
    commit({
      ...db,
      products: db.products.map((product) =>
        product.id === id ? { ...product, ...rest } : product,
      ),
    });
    return id;
  }
  const product: Product = { ...rest, id: uid("p") };
  commit({ ...db, products: [product, ...db.products] });
  return product.id;
}

export function deleteProduct(id: string): void {
  cart = cart.filter((item) => item.productId !== id);
  persistCart();
  commit({ ...db, products: db.products.filter((product) => product.id !== id) });
}

export function setProductAvailable(id: string, available: boolean): void {
  commit({
    ...db,
    products: db.products.map((product) =>
      product.id === id ? { ...product, available } : product,
    ),
  });
}

export interface OrderDraft {
  customer: string;
  email: string;
  phone: string;
  items: Order["items"];
  notes: string;
  pickupDate: string;
  pickupTime: string;
}

export function createOrder(draft: OrderDraft): Order {
  const total = draft.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const order: Order = {
    id: uid("o"),
    code: nextOrderCode(db.orders),
    status: "new",
    total: Math.round(total * 100) / 100,
    createdAt: new Date().toISOString(),
    ...draft,
  };
  commit({ ...db, orders: [order, ...db.orders] });
  return order;
}

export function updateOrder(id: string, patch: Partial<Order>): void {
  commit({
    ...db,
    orders: db.orders.map((order) => {
      if (order.id !== id) {
        return order;
      }
      const merged = { ...order, ...patch };
      const total = merged.items.reduce((sum, item) => sum + item.price * item.qty, 0);
      return { ...merged, total: Math.round(total * 100) / 100 };
    }),
  });
}

export function setOrderStatus(id: string, status: OrderStatus): void {
  updateOrder(id, { status });
}

export function deleteOrder(id: string): void {
  commit({ ...db, orders: db.orders.filter((order) => order.id !== id) });
}

export interface InventoryInput {
  id?: string;
  name: string;
  stock: number;
  unit: string;
  lowAt: number;
}

export function saveInventory(input: InventoryInput): string {
  const { id, ...rest } = input;
  if (id) {
    commit({
      ...db,
      inventory: db.inventory.map((item) =>
        item.id === id ? { ...item, ...rest } : item,
      ),
    });
    return id;
  }
  const item: InventoryItem = { ...rest, id: uid("i") };
  commit({ ...db, inventory: [...db.inventory, item] });
  return item.id;
}

export function deleteInventory(id: string): void {
  commit({ ...db, inventory: db.inventory.filter((item) => item.id !== id) });
}

export function adjustInventory(id: string, delta: number): void {
  commit({
    ...db,
    inventory: db.inventory.map((item) =>
      item.id === id
        ? { ...item, stock: Math.max(0, Math.round((item.stock + delta) * 100) / 100) }
        : item,
    ),
  });
}

export function setInventoryStock(id: string, stock: number): void {
  commit({
    ...db,
    inventory: db.inventory.map((item) =>
      item.id === id ? { ...item, stock: Math.max(0, stock) } : item,
    ),
  });
}

export function setInventoryThreshold(id: string, lowAt: number): void {
  commit({
    ...db,
    inventory: db.inventory.map((item) =>
      item.id === id ? { ...item, lowAt: Math.max(0, lowAt) } : item,
    ),
  });
}

export function updateSlot(
  id: string,
  patch: Partial<Pick<PickupSlot, "capacity" | "closed" | "booked">>,
): void {
  commit({
    ...db,
    slots: db.slots.map((slot) => (slot.id === id ? { ...slot, ...patch } : slot)),
  });
}

export function saveSettings(patch: Partial<Settings>): void {
  commit({ ...db, settings: { ...db.settings, ...patch } });
}

export function resetDemoData(): void {
  cart = [];
  persistCart();
  commit(createSeed());
}

export function addToCart(productId: string, qty = 1): void {
  const product = db.products.find((item) => item.id === productId);
  if (!product || !product.available || product.stock <= 0) {
    return;
  }
  const existing = cart.find((item) => item.productId === productId);
  if (existing) {
    cart = cart.map((item) =>
      item.productId === productId
        ? { ...item, qty: Math.min(product.stock, item.qty + qty) }
        : item,
    );
  } else {
    cart = [...cart, { productId, qty: Math.min(product.stock, qty) }];
  }
  persistCart();
  notify();
}

export function setCartQty(productId: string, qty: number): void {
  const product = db.products.find((item) => item.id === productId);
  const max = product ? product.stock : 0;
  const next = Math.max(0, Math.min(max, qty));
  cart =
    next === 0
      ? cart.filter((item) => item.productId !== productId)
      : cart.map((item) =>
          item.productId === productId ? { ...item, qty: next } : item,
        );
  persistCart();
  notify();
}

export function removeFromCart(productId: string): void {
  cart = cart.filter((item) => item.productId !== productId);
  persistCart();
  notify();
}

export function clearCart(): void {
  cart = [];
  persistCart();
  notify();
}

export function useDB(): DB {
  const [value, setValue] = useState(db);
  useEffect(() => subscribe(() => setValue(db)), []);
  return value;
}

export function useCart(): CartItem[] {
  const [value, setValue] = useState(cart);
  useEffect(() => subscribe(() => setValue(cart)), []);
  return value;
}

export function useSession(): string | null {
  const [value, setValue] = useState(session);
  useEffect(() => subscribe(() => setValue(session)), []);
  return value;
}
