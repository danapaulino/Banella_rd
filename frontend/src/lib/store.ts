/** The app data, loaded from the API and shared by every screen. */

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
import { ApiError, api, setToken } from "./api";
import { activeLang, translate } from "./i18n";

const SESSION_KEY = "banella.session.v2";
const CART_KEY = "banella.cart.v1";

export const DEMO_EMAIL = "demo@example.com";
export const DEMO_PASSWORD = "demo1234";

const EMPTY_DB: DB = {
  products: [],
  orders: [],
  inventory: [],
  slots: [],
  settings: {
    businessName: "",
    tagline: "",
    phone: "",
    email: "",
    address: "",
    orderingOpen: false,
    notice: "",
    pickupNote: "",
  },
};

interface Session {
  token: string;
  email: string;
}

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

let db: DB = EMPTY_DB;
let ready = false;
let loading = true;
let message = "";
let session: Session | null = readJSON<Session | null>(SESSION_KEY, null);
let cart: CartItem[] = readJSON<CartItem[]>(CART_KEY, []);

setToken(session?.token ?? null);

function persistCart(): void {
  writeJSON(CART_KEY, cart);
}

function describe(error: unknown): string {
  const lang = activeLang();
  if (error instanceof ApiError) {
    if (error.status === 401) {
      session = null;
      setToken(null);
      writeJSON(SESSION_KEY, null);
      return translate(lang, "store.signInAgain");
    }
    const detail = error.message;
    if (detail === "Wrong email or password") {
      return translate(lang, "login.error");
    }
    if (detail.startsWith("Unknown product:")) {
      return translate(lang, "store.productUnavailable");
    }
    if (detail.endsWith("is sold out or low on stock")) {
      return translate(lang, "store.productSoldOut");
    }
    if (detail.endsWith(" not found")) {
      return translate(lang, "store.notFound");
    }
    return detail;
  }
  return error instanceof Error
    ? error.message
    : translate(lang, "store.genericError");
}

function remember(error: unknown): void {
  message = describe(error);
  notify();
}

export function dismissMessage(): void {
  message = "";
  notify();
}

/* --- Reading -------------------------------------------------------------- */

export async function loadDB(): Promise<void> {
  if (!ready) {
    loading = true;
    notify();
  }
  try {
    db = await api.get<DB>("/db");
    message = "";
    ready = true;
  } catch (error) {
    remember(error);
  } finally {
    loading = false;
    notify();
  }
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
  return session?.email ?? null;
}

/* --- Login ---------------------------------------------------------------- */

export async function login(email: string, password: string): Promise<boolean> {
  try {
    const result = await api.post<Session>("/auth/login", { email, password });
    session = { token: result.token, email: result.email };
    setToken(result.token);
    writeJSON(SESSION_KEY, session);
    message = "";
    notify();
    return true;
  } catch (error) {
    message = describe(error);
    notify();
    return false;
  }
}

export function logout(): void {
  session = null;
  setToken(null);
  writeJSON(SESSION_KEY, null);
  notify();
}

/* --- Products ------------------------------------------------------------- */

export type ProductInput = Omit<Product, "id"> & { id?: string };

export async function saveProduct(input: ProductInput): Promise<string> {
  const { id, ...rest } = input;
  try {
    if (id) {
      const saved = await api.patch<Product>(`/products/${id}`, rest);
      db = {
        ...db,
        products: db.products.map((product) =>
          product.id === saved.id ? saved : product,
        ),
      };
      notify();
      return saved.id;
    }
    const created = await api.post<Product>("/products", rest);
    db = { ...db, products: [created, ...db.products] };
    notify();
    return created.id;
  } catch (error) {
    remember(error);
    return id ?? "";
  }
}

export async function deleteProduct(id: string): Promise<void> {
  try {
    await api.delete(`/products/${id}`);
    cart = cart.filter((item) => item.productId !== id);
    persistCart();
    db = { ...db, products: db.products.filter((product) => product.id !== id) };
    notify();
  } catch (error) {
    remember(error);
  }
}

export async function setProductAvailable(
  id: string,
  available: boolean,
): Promise<void> {
  try {
    const saved = await api.patch<Product>(`/products/${id}`, { available });
    db = {
      ...db,
      products: db.products.map((product) =>
        product.id === saved.id ? saved : product,
      ),
    };
    notify();
  } catch (error) {
    remember(error);
  }
}

/* --- Orders --------------------------------------------------------------- */

export interface OrderDraft {
  customer: string;
  email: string;
  phone: string;
  items: Order["items"];
  notes: string;
  pickupDate: string;
  pickupTime: string;
}

export async function createOrder(draft: OrderDraft): Promise<Order | null> {
  try {
    const order = await api.post<Order>("/orders", draft);
    db = { ...db, orders: [order, ...db.orders] };
    notify();
    void loadDB();
    return order;
  } catch (error) {
    remember(error);
    return null;
  }
}

export async function updateOrder(id: string, patch: Partial<Order>): Promise<void> {
  try {
    const saved = await api.patch<Order>(`/orders/${id}`, patch);
    db = {
      ...db,
      orders: db.orders.map((order) => (order.id === saved.id ? saved : order)),
    };
    notify();
  } catch (error) {
    remember(error);
  }
}

export async function setOrderStatus(id: string, status: OrderStatus): Promise<void> {
  await updateOrder(id, { status });
}

export async function deleteOrder(id: string): Promise<void> {
  try {
    await api.delete(`/orders/${id}`);
    db = { ...db, orders: db.orders.filter((order) => order.id !== id) };
    notify();
  } catch (error) {
    remember(error);
  }
}

/* --- Inventory ------------------------------------------------------------ */

export interface InventoryInput {
  id?: string;
  name: string;
  stock: number;
  unit: string;
  lowAt: number;
}

export async function saveInventory(input: InventoryInput): Promise<string> {
  const { id, ...rest } = input;
  try {
    if (id) {
      const saved = await api.patch<InventoryItem>(`/inventory/${id}`, rest);
      db = {
        ...db,
        inventory: db.inventory.map((item) => (item.id === saved.id ? saved : item)),
      };
      notify();
      return saved.id;
    }
    const created = await api.post<InventoryItem>("/inventory", rest);
    db = {
      ...db,
      inventory: [...db.inventory, created].sort((a, b) => a.name.localeCompare(b.name)),
    };
    notify();
    return created.id;
  } catch (error) {
    remember(error);
    return id ?? "";
  }
}

export async function deleteInventory(id: string): Promise<void> {
  try {
    await api.delete(`/inventory/${id}`);
    db = { ...db, inventory: db.inventory.filter((item) => item.id !== id) };
    notify();
  } catch (error) {
    remember(error);
  }
}

export async function adjustInventory(id: string, delta: number): Promise<void> {
  try {
    const saved = await api.post<InventoryItem>(`/inventory/${id}/adjust`, { delta });
    db = {
      ...db,
      inventory: db.inventory.map((item) => (item.id === saved.id ? saved : item)),
    };
    notify();
  } catch (error) {
    remember(error);
  }
}

export async function setInventoryStock(id: string, stock: number): Promise<void> {
  try {
    const saved = await api.patch<InventoryItem>(`/inventory/${id}`, {
      stock: Math.max(0, stock),
    });
    db = {
      ...db,
      inventory: db.inventory.map((item) => (item.id === saved.id ? saved : item)),
    };
    notify();
  } catch (error) {
    remember(error);
  }
}

export async function setInventoryThreshold(id: string, lowAt: number): Promise<void> {
  try {
    const saved = await api.patch<InventoryItem>(`/inventory/${id}`, {
      lowAt: Math.max(0, lowAt),
    });
    db = {
      ...db,
      inventory: db.inventory.map((item) => (item.id === saved.id ? saved : item)),
    };
    notify();
  } catch (error) {
    remember(error);
  }
}

/* --- Pickup slots and settings -------------------------------------------- */

export async function updateSlot(
  id: string,
  patch: Partial<Pick<PickupSlot, "capacity" | "closed" | "booked">>,
): Promise<void> {
  try {
    const saved = await api.patch<PickupSlot>(`/slots/${id}`, patch);
    db = {
      ...db,
      slots: db.slots.map((slot) => (slot.id === saved.id ? saved : slot)),
    };
    notify();
  } catch (error) {
    remember(error);
  }
}

export async function saveSettings(patch: Partial<Settings>): Promise<boolean> {
  try {
    const saved = await api.patch<Settings>("/settings", patch);
    db = { ...db, settings: saved };
    notify();
    return true;
  } catch (error) {
    remember(error);
    return false;
  }
}

export async function resetDemoData(): Promise<boolean> {
  try {
    await api.post("/admin/reset");
    cart = [];
    persistCart();
    await loadDB();
    return true;
  } catch (error) {
    remember(error);
    return false;
  }
}

/* --- Basket --------------------------------------------------------------- */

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

/* --- Hooks ---------------------------------------------------------------- */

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
  const [value, setValue] = useState(getSession());
  useEffect(() => subscribe(() => setValue(getSession())), []);
  return value;
}

export function useStatus(): { loading: boolean; message: string } {
  const [state, setState] = useState({ loading, message });
  useEffect(
    () => subscribe(() => setState({ loading, message })),
    [],
  );
  return state;
}

let started = false;

export function startApp(): void {
  if (started) {
    return;
  }
  started = true;
  void loadDB();
}
