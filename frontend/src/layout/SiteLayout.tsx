import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";

import { Brandmark } from "../components/Brandmark";
import { useRoute } from "../lib/router";
import { useCart, useDB } from "../lib/store";

export function SiteLayout({
  children,
  onOpenCart,
}: {
  children: ComponentChildren;
  onOpenCart: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const route = useRoute();
  const cart = useCart();
  const db = useDB();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const isActive = (path: string) =>
    path === "/" ? route === "/" : route === path || route.startsWith(`${path}/`);

  return (
    <div class="site">
      <header class="site-header">
        <div class="container header-inner">
          <a class="brand-link" href="#/" aria-label="BANELLA home">
            <Brandmark />
          </a>

          <nav class={`site-nav${menuOpen ? " is-open" : ""}`} aria-label="Main">
            {[
              { path: "/", label: "Home", testid: "nav-home" },
              { path: "/menu", label: "Menu", testid: "nav-menu" },
              { path: "/story", label: "Our story", testid: "nav-story" },
              { path: "/pickup", label: "Pickup", testid: "nav-pickup" },
              { path: "/contact", label: "Contact", testid: "nav-contact" },
            ].map((item) => (
              <a
                key={item.path}
                href={`#${item.path}`}
                class={isActive(item.path) ? "is-active" : ""}
                data-testid={item.testid}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#/admin"
              class="nav-owner"
              data-testid="nav-owner"
              onClick={() => setMenuOpen(false)}
            >
              Owner
            </a>
          </nav>

          <div class="header-actions">
            <button
              class="btn btn-primary"
              onClick={onOpenCart}
              data-testid="cart-open"
            >
              Order
              {count > 0 ? <span class="cart-count">{count}</span> : null}
            </button>
            <button
              class="icon-btn nav-toggle"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((value) => !value)}
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <main class="site-main">{children}</main>

      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-brand">
            <Brandmark />
            <p>{db.settings.tagline}</p>
          </div>
          <div class="footer-col">
            <h3>Explore</h3>
            <a href="#/menu">Menu</a>
            <a href="#/story">Our story</a>
            <a href="#/pickup">Pickup</a>
            <a href="#/contact">Contact</a>
          </div>
          <div class="footer-col">
            <h3>Visit</h3>
            <p>{db.settings.address}</p>
            <p>{db.settings.phone}</p>
            <p>{db.settings.email}</p>
          </div>
          <div class="footer-col">
            <h3>Owner</h3>
            <a href="#/admin">Owner sign in</a>
            <span class="muted">Demo data for learning.</span>
          </div>
        </div>
        <div class="container footer-bottom">
          <span>
            © {new Date().getFullYear()} {db.settings.businessName}
          </span>
          <span>Sourdough bread and more</span>
        </div>
      </footer>
    </div>
  );
}
