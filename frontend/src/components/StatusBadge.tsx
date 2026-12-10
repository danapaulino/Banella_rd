import type { OrderStatus } from "../types";

const LABELS: Record<OrderStatus, string> = {
  new: "New",
  confirmed: "Confirmed",
  ready: "Ready",
  completed: "Completed",
  cancelled: "Cancelled",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <span class={`badge badge-${status}`}>{LABELS[status]}</span>;
}
