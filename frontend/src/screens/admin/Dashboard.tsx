import { StatusBadge } from "../../components/StatusBadge";
import {
  dayLabel,
  formatLongDate,
  greeting,
  money,
  timeLabel,
  todayISO,
} from "../../lib/format";
import { useT } from "../../lib/i18n";
import { useDB } from "../../lib/store";
import { AdminLayout } from "../../layout/AdminLayout";

export function Dashboard() {
  const db = useDB();
  const t = useT();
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
      title={t("admin.dash.title")}
      subtitle={t("admin.dash.subtitle", { greeting: greeting() })}
    >
      <div class="stat-grid" data-testid="dashboard">
        <article class="stat-card">
          <p class="stat-label">{t("admin.dash.todayOrders")}</p>
          <p class="stat-value">{todaysOrders.length}</p>
          <p class="muted">
            {t("admin.dash.toCollect", { count: pickups.length })}
          </p>
        </article>
        <article class="stat-card">
          <p class="stat-label">{t("admin.dash.revenue")}</p>
          <p class="stat-value">{money(revenue)}</p>
          <p class="muted">{t("admin.dash.paidAtPickup")}</p>
        </article>
        <article class="stat-card">
          <p class="stat-label">{t("admin.dash.ready")}</p>
          <p class="stat-value">{ready}</p>
          <p class="muted">{t("admin.dash.onShelf")}</p>
        </article>
        <article class="stat-card">
          <p class="stat-label">{t("admin.dash.lowStock")}</p>
          <p class="stat-value">{lowStock.length}</p>
          <p class="muted">{t("admin.dash.toCheck")}</p>
        </article>
      </div>

      {lowStock.length > 0 || ready > 0 ? (
        <div class="alert-row">
          {ready > 0 ? (
            <p class="notice notice-sage">
              {t(ready === 1 ? "admin.dash.readyOne" : "admin.dash.readyMany", {
                count: ready,
              })}{" "}
              <a href="#/admin/orders">{t("admin.dash.viewOrders")}</a>
            </p>
          ) : null}
          {lowStock.length > 0 ? (
            <p class="notice notice-warm">
              {t(lowStock.length === 1 ? "admin.dash.lowOne" : "admin.dash.lowMany", {
                count: lowStock.length,
              })}{" "}
              <a href="#/admin/inventory">{t("admin.dash.checkInventory")}</a>
            </p>
          ) : null}
        </div>
      ) : null}

      <section class="panel">
        <div class="panel-head">
          <div>
            <p class="eyebrow">{formatLongDate(today)}</p>
            <h2>{t("admin.dash.todayPickups")}</h2>
          </div>
          <a class="btn btn-secondary btn-sm" href="#/admin/orders">
            {t("admin.dash.allOrders")}
          </a>
        </div>

        {pickups.length === 0 ? (
          <p class="muted">{t("admin.dash.noPickups")}</p>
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
            <p class="eyebrow">{t("admin.dash.latest")}</p>
            <h2>{t("admin.dash.recent")}</h2>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>{t("table.order")}</th>
                <th>{t("table.customer")}</th>
                <th>{t("table.pickup")}</th>
                <th>{t("table.status")}</th>
                <th class="align-right">{t("table.total")}</th>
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
            <p class="eyebrow">{t("admin.dash.shortcuts")}</p>
            <h2>{t("admin.dash.quickActions")}</h2>
          </div>
        </div>
        <div class="quick-actions">
          <a class="btn btn-primary" href="#/admin/products/new">
            {t("admin.dash.addProduct")}
          </a>
          <a class="btn btn-secondary" href="#/admin/orders">
            {t("admin.dash.reviewOrders")}
          </a>
          <a class="btn btn-secondary" href="#/admin/schedule">
            {t("admin.dash.manageSchedule")}
          </a>
          <a class="btn btn-secondary" href="#/admin/settings">
            {t("admin.dash.storeSettings")}
          </a>
        </div>
      </section>
    </AdminLayout>
  );
}
