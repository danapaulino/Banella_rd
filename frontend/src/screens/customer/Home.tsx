import pacienciaPhoto from "../../assets/paciencia.jpeg";
import { ProductCard } from "../../components/ProductCard";
import { Sprig } from "../../components/Sprig";
import { useT } from "../../lib/i18n";
import { useDB } from "../../lib/store";

export function Home() {
  const db = useDB();
  const t = useT();
  const featured = db.products
    .filter((product) => product.featured && product.available)
    .slice(0, 3);

  return (
    <>
      <section class="hero">
        <Sprig className="hero-sprig" />
        <div class="container hero-inner">
          <p class="eyebrow eyebrow-light">{t("home.eyebrow")}</p>
          <h1>
            {t("home.title1")}
            <br />
            {t("home.title2")}
          </h1>
          <p class="hero-lead">{t("home.lead")}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/menu">
              {t("home.ctaMenu")}
            </a>
            <a class="btn btn-secondary btn-on-dark" href="#/pickup">
              {t("home.ctaPickup")}
            </a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="eyebrow">{t("home.thisWeek")}</p>
              <h2>{t("home.featured")}</h2>
            </div>
            <a class="link-arrow" href="#/menu">
              {t("home.seeAll")}
            </a>
          </div>
          <div class="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section class="section section-sage">
        <div class="container split">
          <div class="split-art">
            <img
              class="story-photo"
              src={pacienciaPhoto}
              alt={t("home.photoAlt")}
            />
          </div>
          <div>
            <p class="eyebrow">{t("home.storyEyebrow")}</p>
            <h2>{t("home.storyTitle")}</h2>
            <p>{t("home.storyBody")}</p>
            <a class="btn btn-secondary" href="#/story">
              {t("home.readStory")}
            </a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <p class="eyebrow">{t("home.goodToKnow")}</p>
              <h2>{t("home.orderingTitle")}</h2>
            </div>
          </div>
          <div class="info-grid">
            <article class="info-card">
              <h3>{t("home.orderOnline")}</h3>
              <p>{t("home.orderOnlineBody")}</p>
              <a href="#/menu">{t("home.startOrder")}</a>
            </article>
            <article class="info-card">
              <h3>{t("home.pickupTitle")}</h3>
              <p>{db.settings.pickupNote}</p>
              <a href="#/pickup">{t("home.pickupDetails")}</a>
            </article>
            <article class="info-card">
              <h3>{t("home.sayHello")}</h3>
              <p>
                {db.settings.phone}
                <br />
                {db.settings.email}
              </p>
              <a href="#/contact">{t("home.contactUs")}</a>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
