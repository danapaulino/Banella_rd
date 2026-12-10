import { StatusBadge } from "../../components/StatusBadge";
import {
  dayLabel,
  formatLongDate,
  greeting,
  money,
  timeLabel,
  todayISO,
} from "../../lib/format";
import { useDB } from "../../lib/store";
import { AdminLayout } from "../../layout/AdminLayout";

export function Dashboard() {
  const db = useDB();
  const today = todayISO();

  const todaysOrders = db.orders.filter(
    (order) => order.pickupDate === today && order.status !== "cancelled",
  );
  const revenue = todaysOrders.reduce((sum, order) => sum + order.total, 0);
  const ready = todaysOrders.filter((order) => order.status === "ready").length;
  const lowStock = db.inventory.filter((item) => item.stock <= item.lowAt);
  const pickups = todaysOrders
    .filter((order) => order.status !== "completed")
    .slice()
    .sort((a, b) => a.pickupTime.localeCompare(b.pickupTime));
  const recent = db.orders
    .slice()
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  return (
    <AdminLayout
      title="Dashboard"
      subtitle={`${greeting()}. Here is today at the bakery.`}
    >
      <div class="stat-grid" data-testid="dashboard">
        <article class="stat-card">
          <p class="stat-label">Today's orders</p>
          <p class="stat-value">{todaysOrders.length}</p>
          <p class="muted">{pickups.length} still to collect</p>
        </article>
        <article class="stat-card">
          <p class="stat-label">Today's revenue</p>
          <p class="stat-value">{money(revenue)}</p>
          <p class="muted">Paid at pickup</p>
        </article>
        <article class="stat-card">
          <p class="stat-label">Ready for pickup</p>
          <p class="stat-value">{ready}</p>
          <p class="muted">Waiting on the shelf</p>
        </article>
        <article class="stat-card">
          <p class="stat-label">Low stock</p>
          <p class="stat-value">{lowStock.length}</p>
          <p class="muted">Ingredients to check</p>
        </article>
      </div>

      {lowStock.length > 0 || ready > 0 ? (
        <div class="alert-row">
          {ready > 0 ? (
            <p class="notice notice-sage">
              {ready} {ready === 1 ? "order is" : "orders are"} ready for
              pickup. <a href="#/admin/orders">View orders →</a>
            </p>
          ) : null}
          {lowStock.length > 0 ? (
            <p class="notice notice-warm">
              {lowStock.length}{" "}
              {lowStock.length === 1 ? "ingredient is" : "ingredients are"} low.{" "}
              <a href="#/admin/inventory">Check inventory →</a>
            </p>
          ) : null}
        </div>
      ) : null}

      <section class="panel">
        <div class="panel-head">
          <div>
            <p class="eyebrow">{formatLongDate(today)}</p>
            <h2>Today's pickups</h2>
          </div>
          <a class="btn btn-secondary btn-sm" href="#/admin/orders">
            All orders
          </a>
        </div>

        {pickups.length === 0 ? (
          <p class="muted">No pickups left for today.</p>
        ) : (
          <ul class="pickup-list">
            {pickups.map((order) => (
              <li key={order.id}>
                <span class="pickup-time">{timeLabel(order.pickupTime)}</span>
                <div class="pickup-main">
                  <a href={`#/admin/orders/${order.id}`}>{order.customer}</a>
                  <span class="muted">
                    {order.items.map((item) => `${item.qty}× ${item.name}`).join(", ")}
                  </span>
                </div>
                <StatusBadge status={order.status} />
                <span class="pickup-total">{money(order.total)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <p class="eyebrow">Latest</p>
            <h2>Recent orders</h2>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Pickup</th>
                <th>Status</th>
                <th class="align-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((order) => (
                <tr key={order.id}>
                  <td>
                    <a href={`#/admin/orders/${order.id}`}>{order.code}</a>
                  </td>
                  <td>{order.customer}</td>
                  <td>
                    {dayLabel(order.pickupDate)}, {timeLabel(order.pickupTime)}
                  </td>
                  <td>
                    <StatusBadge status={order.status} />
                  </td>
                  <td class="align-right">{money(order.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <p class="eyebrow">Shortcuts</p>
            <h2>Quick actions</h2>
          </div>
        </div>
        <div class="quick-actions">
          <a class="btn btn-primary" href="#/admin/products/new">
            Add product
          </a>
          <a class="btn btn-secondary" href="#/admin/orders">
            Review orders
          </a>
          <a class="btn btn-secondary" href="#/admin/schedule">
            Manage schedule
          </a>
          <a class="btn btn-secondary" href="#/admin/settings">
            Store settings
          </a>
        </div>
      </section>
    </AdminLayout>
  );
}
