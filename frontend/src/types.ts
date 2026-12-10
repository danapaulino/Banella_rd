export const CATEGORIES = ["Sourdough", "Sweet bakes", "Savory", "Pantry"] as const;
export type Category = (typeof CATEGORIES)[number];

export const ORDER_STATUSES = ["new", "confirmed", "ready", "completed", "cancelled"] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const TINTS = ["sage", "wheat", "rye", "cocoa"] as const;
export type Tint = (typeof TINTS)[number];

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  available: boolean;
  featured: boolean;
  allergens: string[];
  stock: number;
  tint: Tint;
  image: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  code: string;
  customer: string;
  email: string;
  phone: string;
  items: OrderItem[];
  notes: string;
  pickupDate: string;
  pickupTime: string;
  status: OrderStatus;
  total: number;
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  stock: number;
  unit: string;
  lowAt: number;
}

export interface PickupSlot {
  id: string;
  day: string;
  start: string;
  end: string;
  capacity: number;
  booked: number;
  closed: boolean;
}

export interface Settings {
  businessName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  orderingOpen: boolean;
  notice: string;
  pickupNote: string;
}

export interface DB {
  products: Product[];
  orders: Order[];
  inventory: InventoryItem[];
  slots: PickupSlot[];
  settings: Settings;
}

export interface CartItem {
  productId: string;
  qty: number;
}
