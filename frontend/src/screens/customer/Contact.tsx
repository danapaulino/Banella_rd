import { useT } from "../../lib/i18n";
import { useDB } from "../../lib/store";

export function Contact() {
  const db = useDB();
  const t = useT();
  const settings = db.settings;
  const phoneHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  const mailSubject = encodeURIComponent(t("contact.subject"));

  return (
    <>
      <section class="page-head">
        <div class="container narrow">
          <p class="eyebrow">{t("contact.eyebrow")}</p>
          <h1>{t("contact.title")}</h1>
          <p class="lead">{t("contact.lead")}</p>
        </div>
      </section>

      <section class="section-tight">
        <div class="container contact-grid">
          <div class="panel">
            <h2>{t("contact.bakery")}</h2>
            <dl class="detail-list">
              <div>
                <dt>{t("contact.address")}</dt>
                <dd>{settings.address}</dd>
              </div>
              <div>
                <dt>{t("contact.phone")}</dt>
                <dd>
                  <a href={phoneHref}>{settings.phone}</a>
                </dd>
              </div>
              <div>
                <dt>{t("contact.email")}</dt>
                <dd>
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </dd>
              </div>
              <div>
                <dt>{t("contact.days")}</dt>
                <dd>{t("contact.daysValue")}</dd>
              </div>
              <div>
                <dt>{t("contact.pickup")}</dt>
                <dd>{settings.pickupNote}</dd>
              </div>
            </dl>
            <a
              class="btn btn-primary btn-block"
              href={`mailto:${settings.email}?subject=${mailSubject}`}
            >
              {t("contact.emailBtn")}
            </a>
          </div>

          <div class="panel panel-sage">
            <p class="eyebrow">{t("contact.note")}</p>
            <h2>{settings.notice}</h2>
            <p>{t("contact.noteBody")}</p>
            <a class="btn btn-secondary" href="#/menu">
              {t("contact.seeMenu")}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
