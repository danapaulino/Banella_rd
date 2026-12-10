import { useDB } from "../../lib/store";

export function Contact() {
  const db = useDB();
  const settings = db.settings;
  const phoneHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;

  return (
    <>
      <section class="page-head">
        <div class="container narrow">
          <p class="eyebrow">Contact</p>
          <h1>Come say hello</h1>
          <p class="lead">
            We are a small team, so the quickest way to reach us is by email.
            For same-day orders, call the bakery.
          </p>
        </div>
      </section>

      <section class="section-tight">
        <div class="container contact-grid">
          <div class="panel">
            <h2>The bakery</h2>
            <dl class="detail-list">
              <div>
                <dt>Address</dt>
                <dd>{settings.address}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={phoneHref}>{settings.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </dd>
              </div>
              <div>
                <dt>Opening days</dt>
                <dd>Thursday to Sunday, 8:00 – 18:00</dd>
              </div>
              <div>
                <dt>Pickup</dt>
                <dd>{settings.pickupNote}</dd>
              </div>
            </dl>
            <a
              class="btn btn-primary btn-block"
              href={`mailto:${settings.email}?subject=BANELLA%20question`}
            >
              Email the bakery
            </a>
          </div>

          <div class="panel panel-sage">
            <p class="eyebrow">A note</p>
            <h2>{settings.notice}</h2>
            <p>
              Want to know what is baking this week? The menu is always the
              freshest place to look.
            </p>
            <a class="btn btn-secondary" href="#/menu">
              See the menu
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
