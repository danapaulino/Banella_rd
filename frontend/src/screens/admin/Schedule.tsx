import { dayLabel, formatLongDate, timeLabel } from "../../lib/format";
import { updateSlot, useDB } from "../../lib/store";
import { AdminLayout } from "../../layout/AdminLayout";

export function Schedule() {
  const db = useDB();
  const days = Array.from(new Set(db.slots.map((slot) => slot.day)));

  const setDay = (day: string, closed: boolean) => {
    db.slots
      .filter((slot) => slot.day === day)
      .forEach((slot) => updateSlot(slot.id, { closed }));
  };

  return (
    <AdminLayout
      title="Schedule"
      subtitle="Pickup windows and how many orders each one can hold."
    >
      <div class="schedule-list">
        {days.map((day) => {
          const daySlots = db.slots.filter((slot) => slot.day === day);
          const allClosed = daySlots.every((slot) => slot.closed);
          return (
            <section class="panel" key={day} data-testid="schedule-day">
              <div class="panel-head">
                <div>
                  <p class="eyebrow">{formatLongDate(day)}</p>
                  <h2>{dayLabel(day)}</h2>
                </div>
                <button
                  class="btn btn-secondary btn-sm"
                  onClick={() => setDay(day, !allClosed)}
                >
                  {allClosed ? "Open day" : "Close day"}
                </button>
              </div>

              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Window</th>
                      <th class="align-right">Booked</th>
                      <th class="align-right">Capacity</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {daySlots.map((slot) => (
                      <tr key={slot.id}>
                        <td>
                          {timeLabel(slot.start)} – {timeLabel(slot.end)}
                        </td>
                        <td class="align-right">{slot.booked}</td>
                        <td class="align-right">
                          <input
                            class="input-compact"
                            type="number"
                            min={slot.booked}
                            step="1"
                            value={slot.capacity}
                            aria-label={`${day} ${slot.start} capacity`}
                            onInput={(event) =>
                              updateSlot(slot.id, {
                                capacity: Math.max(
                                  slot.booked,
                                  Number(event.currentTarget.value),
                                ),
                              })
                            }
                          />
                        </td>
                        <td>
                          <button
                            class={`toggle${slot.closed ? "" : " is-on"}`}
                            aria-pressed={!slot.closed}
                            onClick={() =>
                              updateSlot(slot.id, { closed: !slot.closed })
                            }
                          >
                            {slot.closed ? "Closed" : "Open"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>

      <p class="muted">
        Capacity cannot go below the number already booked. Closed windows are
        hidden from customers at checkout.
      </p>
    </AdminLayout>
  );
}
