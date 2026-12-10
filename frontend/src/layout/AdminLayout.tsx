import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";

import { Brandmark } from "../components/Brandmark";
import { formatDate, todayISO } from "../lib/format";
import { useT, type TKey } from "../lib/i18n";
import { navigate, useRoute } from "../lib/router";
import { logout } from "../lib/store";

const NAV: Array<{ href: string; label: TKey; testid: string }> = [
  { href: "/admin", label: "admin.nav.dashboard", testid: "admin-nav-dashboard" },
  { href: "/admin/orders", label: "admin.nav.orders", testid: "admin-nav-orders" },
  { href: "/admin/products", label: "admin.nav.products", testid: "admin-nav-products" },
  { href: "/admin/inventory", label: "admin.nav.inventory", testid: "admin-nav-inventory" },
  { href: "/admin/schedule", label: "admin.nav.schedule", testid: "admin-nav-schedule" },
  { href: "/admin/settings", label: "admin.nav.settings", testid: "admin-nav-settings" },
];

export function AdminLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ComponentChildren;
}) {
  const [navOpen, setNavOpen] = useState(false);
  const route = useRoute();
  const t = useT();

  const isActive = (href: string) =>
    href === "/admin" ? route === "/admin" : route.startsWith(href);

  const signOut = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div class="admin-shell">
      <aside class={`admin-sidebar${navOpen ? " is-open" : ""}`}>
        <a class="admin-brand" href="#/admin" onClick={() => setNavOpen(false)}>
          <Brandmark compact />
          <span class="admin-brand-text">
            BANELLA
            <small>{t("nav.owner")}</small>
          </span>
        </a>

        <nav class="admin-nav" aria-label={t("admin.nav.label")}>
          {NAV.map((item) => (
            <a
              key={item.href}
              href={`#${item.href}`}
              class={isActive(item.href) ? "is-active" : ""}
              data-testid={item.testid}
              onClick={() => setNavOpen(false)}
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div class="admin-sidebar-foot">
          <a class="btn btn-secondary btn-block" href="#/">
            {t("admin.viewSite")}
          </a>
          <button class="btn btn-tertiary btn-block" onClick={signOut}>
            {t("admin.signOut")}
          </button>
        </div>
      </aside>

      <div class="admin-main">
        <header class="admin-topbar">
          <button
            class="icon-btn admin-nav-toggle"
            aria-expanded={navOpen}
            aria-label={t("admin.toggleNav")}
            onClick={() => setNavOpen((value) => !value)}
          >
            ☰
          </button>
          <div class="admin-heading">
            <p class="eyebrow">{t("admin.ownerApp")}</p>
            <h1>{title}</h1>
            {subtitle ? <p class="muted">{subtitle}</p> : null}
          </div>
          <span class="admin-date">{formatDate(todayISO())}</span>
        </header>

        <main class="admin-content">{children}</main>
      </div>
    </div>
  );
}
