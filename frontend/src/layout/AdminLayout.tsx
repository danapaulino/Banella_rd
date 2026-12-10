import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";

import { Brandmark } from "../components/Brandmark";
import { formatDate, todayISO } from "../lib/format";
import { navigate, useRoute } from "../lib/router";
import { logout } from "../lib/store";

const NAV = [
  { href: "/admin", label: "Dashboard", testid: "admin-nav-dashboard" },
  { href: "/admin/orders", label: "Orders", testid: "admin-nav-orders" },
  { href: "/admin/products", label: "Products", testid: "admin-nav-products" },
  { href: "/admin/inventory", label: "Inventory", testid: "admin-nav-inventory" },
  { href: "/admin/schedule", label: "Schedule", testid: "admin-nav-schedule" },
  { href: "/admin/settings", label: "Settings", testid: "admin-nav-settings" },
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
            <small>Owner</small>
          </span>
        </a>

        <nav class="admin-nav" aria-label="Owner app">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={`#${item.href}`}
              class={isActive(item.href) ? "is-active" : ""}
              data-testid={item.testid}
              onClick={() => setNavOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div class="admin-sidebar-foot">
          <a class="btn btn-secondary btn-block" href="#/">
            View site
          </a>
          <button class="btn btn-tertiary btn-block" onClick={signOut}>
            Sign out
          </button>
        </div>
      </aside>

      <div class="admin-main">
        <header class="admin-topbar">
          <button
            class="icon-btn admin-nav-toggle"
            aria-expanded={navOpen}
            aria-label="Toggle owner navigation"
            onClick={() => setNavOpen((value) => !value)}
          >
            ☰
          </button>
          <div class="admin-heading">
            <p class="eyebrow">Owner app</p>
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
