import { useT } from "../lib/i18n";

export function NotFound() {
  const t = useT();

  return (
    <section class="section">
      <div class="container narrow center">
        <p class="eyebrow">404</p>
        <h1>{t("common.notFoundTitle")}</h1>
        <p class="muted">{t("common.notFoundBody")}</p>
        <a class="btn btn-primary" href="#/">
          {t("common.backHome")}
        </a>
      </div>
    </section>
  );
}
