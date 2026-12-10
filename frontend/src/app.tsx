import { useEffect, useState } from "preact/hooks";

import { CartDrawer } from "./layout/CartDrawer";
import { SiteLayout } from "./layout/SiteLayout";
import { useLang, useT } from "./lib/i18n";
import { pathParts, useRoute } from "./lib/router";
import { dismissMessage, startApp, useSession, useStatus } from "./lib/store";
import { Dashboard } from "./screens/admin/Dashboard";
import { Inventory } from "./screens/admin/Inventory";
import { Login } from "./screens/admin/Login";
import { OrderDetail } from "./screens/admin/OrderDetail";
import { Orders } from "./screens/admin/Orders";
import { ProductForm } from "./screens/admin/ProductForm";
import { Products } from "./screens/admin/Products";
import { Schedule } from "./screens/admin/Schedule";
import { Settings } from "./screens/admin/Settings";
import { Contact } from "./screens/customer/Contact";
import { Home } from "./screens/customer/Home";
import { Menu } from "./screens/customer/Menu";
import { Pickup } from "./screens/customer/Pickup";
import { ProductDetail } from "./screens/customer/ProductDetail";
import { Story } from "./screens/customer/Story";
import { NotFound } from "./screens/NotFound";

function customerRoute(parts: string[]) {
  if (parts.length === 0) {
    return <Home />;
  }
  switch (parts[0]) {
    case "menu":
      return parts[1] ? <ProductDetail id={parts[1]} /> : <Menu />;
    case "story":
      return <Story />;
    case "pickup":
      return <Pickup />;
    case "contact":
      return <Contact />;
    default:
      return <NotFound />;
  }
}

function adminRoute(parts: string[]) {
  const section = parts[1];
  if (!section) {
    return <Dashboard />;
  }
  if (section === "orders") {
    return parts[2] ? <OrderDetail id={parts[2]} /> : <Orders />;
  }
  if (section === "products") {
    if (parts[2] === "new") {
      return <ProductForm />;
    }
    return parts[2] ? <ProductForm id={parts[2]} /> : <Products />;
  }
  if (section === "inventory") {
    return <Inventory />;
  }
  if (section === "schedule") {
    return <Schedule />;
  }
  if (section === "settings") {
    return <Settings />;
  }
  return <Dashboard />;
}

function LoadingScreen() {
  const t = useT();
  return (
    <div class="app-loading" role="status">
      <p class="eyebrow">BANELLA</p>
      <p class="muted">{t("common.loading")}</p>
    </div>
  );
}

function ApiBanner({ text }: { text: string }) {
  const t = useT();
  return (
    <div class="api-banner" role="alert">
      <span>{text}</span>
      <button
        class="api-banner-close"
        aria-label={t("common.dismiss")}
        onClick={dismissMessage}
      >
        ×
      </button>
    </div>
  );
}

export function App() {
  const route = useRoute();
  const parts = pathParts(route);
  const session = useSession();
  const status = useStatus();
  const lang = useLang();
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    startApp();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setCartOpen(false);
  }, [route]);

  if (status.loading) {
    return <LoadingScreen />;
  }

  const banner = status.message ? <ApiBanner text={status.message} /> : null;

  if (parts[0] === "admin") {
    return (
      <>
        {banner}
        {session ? adminRoute(parts) : <Login />}
      </>
    );
  }

  return (
    <>
      {banner}
      <SiteLayout onOpenCart={() => setCartOpen(true)}>
        {customerRoute(parts)}
      </SiteLayout>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
