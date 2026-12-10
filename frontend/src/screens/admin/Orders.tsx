import { useState } from "preact/hooks";

import { EmptyState } from "../../components/EmptyState";
import { StatusBadge } from "../../components/StatusBadge";
import { dayLabel, money, timeLabel } from "../../lib/format";
import { STATUS_KEYS, useT } from "../../lib/i18n";
import { useDB } from "../../lib/store";
import { ORDER_STATUSES, type OrderStatus } from "../../types";
import { AdminLayout } from "../../layout/AdminLayout";

function itemsCount(items: Array<{ qty: number }>): number {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

export function Orders() {
  const db = useDB();
  const t = useT();
  const [status, setStatus] = useState<OrderStatus | "all">("all");
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  const orders = db.orders
    .filter((order) => status === "all" || order.status === status)
    .filter(
      (order) =>
        !search ||
        `${order.code} ${order.customer} ${order.email}`.toLowerCase().includes(search),
    )
    .slice()
    .sort((a, b) =>
      `${a.pickupDate} ${a.pickupTime}`.localeCompare(`${b.pickupDate} ${b.pickupTime}`),
    );

  return (
    <AdminLayout
      title={t("admin.orders.title")}
      subtitle={t("admin.orders.subtitle")}
    >
      <div class="toolbar">
        <input
          class="search-input"
          type="search"
          value={query}
          placeholder={t("admin.orders.search")}
          aria-label={t("admin.orders.searchLabel")}
          onInput={(event) => setQuery(event.currentTarget.value)}
          data-testid="orders-search"
        />
        <select
          class="select-compact"
          value={status}
          aria-label={t("admin.orders.filterLabel")}
          onChange={(event) =>
            setStatus(event.currentTarget.value as OrderStatus | "all")
          }
          data-testid="orders-status"
        >
          <option value="all">{t("admin.orders.allStatuses")}</option>
          {ORDER_STATUSES.map((value) => (
            <option key={value} value={value}>
              {t(STATUS_KEYS[value])}
            </option>
          ))}
        </select>
      </div>

      {orders.length === 0 ? (
        <EmptyState title={t("admin.orders.emptyTitle")}>
          {t("admin.orders.emptyBody")}
        </EmptyState>
      ) : (
        <div class="table-wrap" data-testid="orders-table">
          <table class="data-table">
            <thead>
              <tr>
                <th>{t("table.order")}</th>
                <th>{t("table.customer")}</th>
                <th>{t("table.pickup")}</th>
                <th class="align-right">{t("table.items")}</th>
                <th>{t("table.status")}</th>
                <th class="align-right">{t("table.total")}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} data-testid="order-row">
                  <td>
                    <a href={`#/admin/orders/${order.id}`}>{order.code}</a>
                  </td>
                  <td>
                    <span class="cell-strong">{order.customer}</span>
                    <span class="cell-muted">{order.email}</span>
                  </td>
                  <td>
                    {dayLabel(order.pickupDate)}
                    <span class="cell-muted">{timeLabel(order.pickupTime)}</span>
                  </td>
                  <td class="align-right">{itemsCount(order.items)}</td>
                  <td>
                    <StatusBadge status={order.status} />
                  </td>
                  <td class="align-right">{money(order.total)}</td>
                  <td class="align-right">
                    <a class="btn btn-secondary btn-sm" href={`#/admin/orders/${order.id}`}>
                      {t("table.view")}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminLayout>
  );
}
