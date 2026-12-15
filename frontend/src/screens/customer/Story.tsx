import historiaPhoto from "../../assets/historia.jpeg";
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
            <img
              class="story-photo"
              src={historiaPhoto}
              alt={t("story.photoAlt")}
            />
          </div>
          <div class="prose">
            <p>{t("story.paragraph2")}</p>
            <p>{t("story.paragraph3")}</p>
            <p>{t("story.paragraph4")}</p>
          </div>
        </div>
      </section>

      <section class="section section-sage section-quiet">
        <Sprig className="quiet-sprig" />
        <div class="container narrow center">
          <p class="eyebrow">{t("home.eyebrow")}</p>
          <a class="btn btn-secondary" href="#/menu">
            {t("home.ctaMenu")}
          </a>
        </div>
      </section>
    </>
  );
}
