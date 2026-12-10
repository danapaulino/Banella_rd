import { useState } from "preact/hooks";

import { Button } from "../../components/Button";
import { Field } from "../../components/Field";
import { Modal } from "../../components/Modal";
import { getDB, resetDemoData, saveSettings } from "../../lib/store";
import type { Settings as SettingsModel } from "../../types";
import { AdminLayout } from "../../layout/AdminLayout";
import { DEMO_EMAIL, DEMO_PASSWORD, useDB } from "../../lib/store";

export function Settings() {
  const db = useDB();
  const [form, setForm] = useState<SettingsModel>(() => ({ ...db.settings }));
  const [message, setMessage] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  const update = (patch: Partial<SettingsModel>) => {
    setForm((current) => ({ ...current, ...patch }));
  };

  return (
    <AdminLayout
      title="Settings"
      subtitle="Business details and ordering rules."
    >
      <form
        class="panel"
        onSubmit={async (event) => {
          event.preventDefault();
          setMessage("");
          if (await saveSettings(form)) {
            setMessage("Settings saved.");
          }
        }}
      >
        <div class="form-grid">
          <Field id="setting-name" label="Business name">
            <input
              id="setting-name"
              value={form.businessName}
              onInput={(event) => update({ businessName: event.currentTarget.value })}
            />
          </Field>
          <Field id="setting-tagline" label="Tagline">
            <input
              id="setting-tagline"
              value={form.tagline}
              onInput={(event) => update({ tagline: event.currentTarget.value })}
            />
          </Field>
          <Field id="setting-phone" label="Phone">
            <input
              id="setting-phone"
              value={form.phone}
              onInput={(event) => update({ phone: event.currentTarget.value })}
            />
          </Field>
          <Field id="setting-email" label="Email">
            <input
              id="setting-email"
              type="email"
              value={form.email}
              onInput={(event) => update({ email: event.currentTarget.value })}
            />
          </Field>
        </div>

        <Field id="setting-address" label="Address">
          <input
            id="setting-address"
            value={form.address}
            onInput={(event) => update({ address: event.currentTarget.value })}
          />
        </Field>

        <Field id="setting-notice" label="Homepage notice">
          <input
            id="setting-notice"
            value={form.notice}
            onInput={(event) => update({ notice: event.currentTarget.value })}
            data-testid="setting-notice"
          />
        </Field>

        <Field id="setting-pickup" label="Pickup note">
          <textarea
            id="setting-pickup"
            rows={2}
            value={form.pickupNote}
            onInput={(event) => update({ pickupNote: event.currentTarget.value })}
          />
        </Field>

        <label class="check">
          <input
            type="checkbox"
            checked={form.orderingOpen}
            onChange={(event) =>
              update({ orderingOpen: event.currentTarget.checked })
            }
          />
          Ordering is open on the customer site
        </label>

        {message ? (
          <p class="notice notice-sage" role="status">
            {message}
          </p>
        ) : null}

        <div class="form-actions">
          <Button type="submit" data-testid="settings-save">
            Save settings
          </Button>
        </div>
      </form>

      <section class="panel">
        <h2>Demo account</h2>
        <p class="muted">
          Sign in with <strong>{DEMO_EMAIL}</strong> and{" "}
          <strong>{DEMO_PASSWORD}</strong>. This is fake data for learning.
        </p>
      </section>

      <section class="panel panel-warm">
        <h2>Reset demo data</h2>
        <p class="muted">
          Restore the original products, orders, inventory, and pickup windows.
          This also empties the basket.
        </p>
        <Button
          variant="danger"
          onClick={() => setConfirmReset(true)}
          data-testid="reset-data"
        >
          Reset demo data
        </Button>
      </section>

      {confirmReset ? (
        <Modal
          title="Reset all demo data?"
          onClose={() => setConfirmReset(false)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setConfirmReset(false)}>
                Keep my data
              </Button>
              <Button
                variant="danger"
                data-testid="confirm-reset"
                onClick={async () => {
                  setConfirmReset(false);
                  if (await resetDemoData()) {
                    setForm({ ...getDB().settings });
                    setMessage("Demo data restored.");
                  }
                }}
              >
                Reset everything
              </Button>
            </>
          }
        >
          <p>
            Every change you made in the demo will be replaced with the original
            sample data.
          </p>
        </Modal>
      ) : null}
    </AdminLayout>
  );
}
