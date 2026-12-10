import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";

import { Brandmark } from "../components/Brandmark";
import { useLang, useT, setLang, type Lang, type TKey } from "../lib/i18n";
import { useRoute } from "../lib/router";
import { useCart, useDB } from "../lib/store";

const LANGS: Array<{ value: Lang; label: string }> = [
  { value: "es", label: "ES" },
  { value: "en", label: "EN" },
];

const NAV: Array<{ path: string; label: TKey; testid: string }> = [
  { path: "/", label: "nav.home", testid: "nav-home" },
  { path: "/menu", label: "nav.menu", testid: "nav-menu" },
  { path: "/story", label: "nav.story", testid: "nav-story" },
  { path: "/pickup", label: "nav.pickup", testid: "nav-pickup" },
  { path: "/contact", label: "nav.contact", testid: "nav-contact" },
];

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
  const t = useT();
  const lang = useLang();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  const isActive = (path: string) =>
    path === "/" ? route === "/" : route === path || route.startsWith(`${path}/`);

  return (
    <div class="site">
      <header class="site-header">
        <div class="container header-inner">
          <a class="brand-link" href="#/" aria-label={t("brand.home")}>
            <Brandmark />
          </a>

          <nav class={`site-nav${menuOpen ? " is-open" : ""}`} aria-label={t("nav.main")}>
            {NAV.map((item) => (
              <a
                key={item.path}
                href={`#${item.path}`}
                class={isActive(item.path) ? "is-active" : ""}
                data-testid={item.testid}
                onClick={() => setMenuOpen(false)}
              >
                {t(item.label)}
              </a>
            ))}
            <a
              href="#/admin"
              class="nav-owner"
              data-testid="nav-owner"
              onClick={() => setMenuOpen(false)}
            >
              {t("nav.owner")}
            </a>
          </nav>

          <div class="header-actions">
            <div class="lang-switch" role="group" aria-label={t("nav.language")}>
              {LANGS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  class={`lang-btn${lang === item.value ? " is-active" : ""}`}
                  aria-pressed={lang === item.value}
                  onClick={() => setLang(item.value)}
                  data-testid={`lang-${item.value}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              class="btn btn-primary"
              onClick={onOpenCart}
              data-testid="cart-open"
            >
              {t("nav.cart")}
              {count > 0 ? <span class="cart-count">{count}</span> : null}
            </button>
            <button
              class="icon-btn nav-toggle"
              aria-expanded={menuOpen}
              aria-label={t("nav.toggle")}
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
            <h3>{t("footer.explore")}</h3>
            <a href="#/menu">{t("nav.menu")}</a>
            <a href="#/story">{t("nav.story")}</a>
            <a href="#/pickup">{t("nav.pickup")}</a>
            <a href="#/contact">{t("nav.contact")}</a>
          </div>
          <div class="footer-col">
            <h3>{t("footer.visit")}</h3>
            <p>{db.settings.address}</p>
            <p>{db.settings.phone}</p>
            <p>{db.settings.email}</p>
          </div>
          <div class="footer-col">
            <h3>{t("footer.owner")}</h3>
            <a href="#/admin">{t("footer.ownerSignIn")}</a>
            <span class="muted">{t("footer.demo")}</span>
          </div>
        </div>
        <div class="container footer-bottom">
          <span>
            © {new Date().getFullYear()} {db.settings.businessName}
          </span>
          <span>{t("footer.descriptor")}</span>
        </div>
      </footer>
    </div>
  );
}
