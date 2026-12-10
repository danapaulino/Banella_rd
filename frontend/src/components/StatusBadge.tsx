import type { OrderStatus } from "../types";
import { STATUS_KEYS, useT } from "../lib/i18n";

export function StatusBadge({ status }: { status: OrderStatus }) {
  const t = useT();
  return <span class={`badge badge-${status}`}>{t(STATUS_KEYS[status])}</span>;
}
