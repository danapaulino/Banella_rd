import { dayLabel, timeLabel } from "../../lib/format";
import { useDB } from "../../lib/store";

export function Pickup() {
  const db = useDB();
  const days = Array.from(new Set(db.slots.map((slot) => slot.day)));

  return (
    <>
      <section class="page-head">
        <div class="container narrow">
          <p class="eyebrow">Order and pickup</p>
          <h1>Simple, like it should be</h1>
          <p class="lead">
            Order online, then collect your bakes at the bakery door. This is
            how it works.
          </p>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <div class="steps">
            <article class="step">
              <span class="step-number">1</span>
              <h3>Choose your bakes</h3>
              <p>Browse the menu and add what you like to your basket.</p>
            </article>
            <article class="step">
              <span class="step-number">2</span>
              <h3>Pick a window</h3>
              <p>Select a pickup day and time that suits you.</p>
            </article>
            <article class="step">
              <span class="step-number">3</span>
              <h3>Collect and pay</h3>
              <p>Pay at the door when you pick up your order.</p>
            </article>
          </div>
        </div>
      </section>

      <section class="section-tight">
        <div class="container split split-top">
          <div>
            <p class="eyebrow">This week</p>
            <h2>Pickup windows</h2>
            <p class="muted">
              Capacity is limited so every loaf is baked to order.
            </p>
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
                              <span class="badge badge-cancelled">Closed</span>
                            ) : full ? (
                              <span class="badge badge-completed">Full</span>
                            ) : (
                              <span class="badge badge-ready">
                                {slot.capacity - slot.booked} left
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
            <h3>The details</h3>
            <dl class="detail-list">
              <div>
                <dt>Where</dt>
                <dd>{db.settings.address}</dd>
              </div>
              <div>
                <dt>Pickup note</dt>
                <dd>{db.settings.pickupNote}</dd>
              </div>
              <div>
                <dt>Orders</dt>
                <dd>{db.settings.orderingOpen ? "Open now" : "Paused"}</dd>
              </div>
              <div>
                <dt>Changes</dt>
                <dd>Message us at least 24 hours before pickup.</dd>
              </div>
              <div>
                <dt>Allergens</dt>
                <dd>
                  Bakes are made in a kitchen that handles gluten, dairy, eggs,
                  nuts, and sesame.
                </dd>
              </div>
            </dl>
            <a class="btn btn-primary btn-block" href="#/menu">
              Start an order
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
