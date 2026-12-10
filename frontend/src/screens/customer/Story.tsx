import { Artwork } from "../../components/Artwork";
import { Sprig } from "../../components/Sprig";
import { useT } from "../../lib/i18n";

export function Story() {
  const t = useT();

  return (
    <>
      <section class="page-head">
        <div class="container narrow">
          <p class="eyebrow">{t("story.eyebrow")}</p>
          <h1>{t("story.title")}</h1>
          <p class="lead">{t("story.lead")}</p>
        </div>
      </section>

      <section class="section-tight">
        <div class="container split split-top">
          <div class="split-art">
            <Artwork tint="rye" label={t("story.artRye")} />
          </div>
          <div class="prose">
            <h2>{t("story.starterTitle")}</h2>
            <p>{t("story.starterBody")}</p>

            <h2>{t("story.ingredientsTitle")}</h2>
            <p>{t("story.ingredientsBody")}</p>

            <h2>{t("story.shopTitle")}</h2>
            <p>{t("story.shopBody")}</p>
          </div>
        </div>
      </section>

      <section class="section section-sage section-quiet">
        <Sprig className="quiet-sprig" />
        <div class="container narrow center">
          <p class="eyebrow">{t("home.eyebrow")}</p>
          <h2>{t("story.quiet")}</h2>
          <a class="btn btn-secondary btn-on-dark" href="#/menu">
            {t("home.ctaMenu")}
          </a>
        </div>
      </section>
    </>
  );
}
