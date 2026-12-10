import { useState } from "preact/hooks";

import { EmptyState } from "../../components/EmptyState";
import { StatusBadge } from "../../components/StatusBadge";
import { dayLabel, money, timeLabel } from "../../lib/format";
import { useDB } from "../../lib/store";
import { ORDER_STATUSES, type OrderStatus } from "../../types";
import { AdminLayout } from "../../layout/AdminLayout";

function itemsCount(items: Array<{ qty: number }>): number {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

export function Orders() {
  const db = useDB();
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
    <AdminLayout title="Orders" subtitle="Every order, newest pickup first.">
      <div class="toolbar">
        <input
          class="search-input"
          type="search"
          value={query}
          placeholder="Search by code, name, or email"
          aria-label="Search orders"
          onInput={(event) => setQuery(event.currentTarget.value)}
          data-testid="orders-search"
        />
        <select
          class="select-compact"
          value={status}
          aria-label="Filter orders by status"
          onChange={(event) =>
            setStatus(event.currentTarget.value as OrderStatus | "all")
          }
          data-testid="orders-status"
        >
          <option value="all">All statuses</option>
          {ORDER_STATUSES.map((value) => (
            <option key={value} value={value}>
              {value.charAt(0).toUpperCase() + value.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {orders.length === 0 ? (
        <EmptyState title="No orders match">
          Try a different search or status filter.
        </EmptyState>
      ) : (
        <div class="table-wrap" data-testid="orders-table">
          <table class="data-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Pickup</th>
                <th class="align-right">Items</th>
                <th>Status</th>
                <th class="align-right">Total</th>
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
                      View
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
