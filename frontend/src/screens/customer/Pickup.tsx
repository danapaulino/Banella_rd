import { dayLabel, timeLabel } from "../../lib/format";
import { useT } from "../../lib/i18n";
import { useDB } from "../../lib/store";

export function Pickup() {
  const db = useDB();
  const t = useT();
  const days = Array.from(new Set(db.slots.map((slot) => slot.day)));

  return (
    <>
      <section class="page-head">
        <div class="container narrow">
          <p class="eyebrow">{t("pickup.eyebrow")}</p>
          <h1>{t("pickup.title")}</h1>
          <p class="lead">{t("pickup.lead")}</p>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <div class="steps">
            <article class="step">
              <span class="step-number">1</span>
              <h3>{t("pickup.step1Title")}</h3>
              <p>{t("pickup.step1Body")}</p>
            </article>
            <article class="step">
              <span class="step-number">2</span>
              <h3>{t("pickup.step2Title")}</h3>
              <p>{t("pickup.step2Body")}</p>
            </article>
            <article class="step">
              <span class="step-number">3</span>
              <h3>{t("pickup.step3Title")}</h3>
              <p>{t("pickup.step3Body")}</p>
            </article>
          </div>
        </div>
      </section>

      <section class="section-tight">
        <div class="container split split-top">
          <div>
            <p class="eyebrow">{t("pickup.thisWeek")}</p>
            <h2>{t("pickup.windows")}</h2>
            <p class="muted">{t("pickup.capacity")}</p>
            <div class="slot-list">
              {days.map((day) => {
                const daySlots = db.slots.filter((slot) => slot.day === day);
                return (
                  <div class="slot-day" key={day}>
                    <h3>{dayLabel(day)}</h3>
                    <ul>
                      {daySlots.map((slot) => {
                        const full = slot.booked >= slot.capacity;
                        return (
                          <li key={slot.id}>
                            <span>
                              {timeLabel(slot.start)} – {timeLabel(slot.end)}
                            </span>
                            {slot.closed ? (
                              <span class="badge badge-cancelled">
                                {t("pickup.closed")}
                              </span>
                            ) : full ? (
                              <span class="badge badge-completed">
                                {t("pickup.full")}
                              </span>
                            ) : (
                              <span class="badge badge-ready">
                                {t("pickup.left", {
                                  count: slot.capacity - slot.booked,
                                })}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          <div class="panel">
            <h3>{t("pickup.details")}</h3>
            <dl class="detail-list">
              <div>
                <dt>{t("pickup.where")}</dt>
                <dd>{db.settings.address}</dd>
              </div>
              <div>
                <dt>{t("pickup.note")}</dt>
                <dd>{db.settings.pickupNote}</dd>
              </div>
              <div>
                <dt>{t("pickup.orders")}</dt>
                <dd>
                  {db.settings.orderingOpen
                    ? t("pickup.openNow")
                    : t("pickup.paused")}
                </dd>
              </div>
              <div>
                <dt>{t("pickup.changes")}</dt>
                <dd>{t("pickup.changesBody")}</dd>
              </div>
              <div>
                <dt>{t("pickup.allergens")}</dt>
                <dd>{t("pickup.allergensBody")}</dd>
              </div>
            </dl>
            <a class="btn btn-primary btn-block" href="#/menu">
              {t("pickup.start")}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
