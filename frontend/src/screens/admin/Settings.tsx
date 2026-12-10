import { useState } from "preact/hooks";

import { Button } from "../../components/Button";
import { Field } from "../../components/Field";
import { Modal } from "../../components/Modal";
import { useT } from "../../lib/i18n";
import { getDB, resetDemoData, saveSettings } from "../../lib/store";
import type { Settings as SettingsModel } from "../../types";
import { AdminLayout } from "../../layout/AdminLayout";
import { DEMO_EMAIL, DEMO_PASSWORD, useDB } from "../../lib/store";

export function Settings() {
  const db = useDB();
  const t = useT();
  const [form, setForm] = useState<SettingsModel>(() => ({ ...db.settings }));
  const [message, setMessage] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  const update = (patch: Partial<SettingsModel>) => {
    setForm((current) => ({ ...current, ...patch }));
  };

  return (
    <AdminLayout
      title={t("admin.set.title")}
      subtitle={t("admin.set.subtitle")}
    >
      <form
        class="panel"
        onSubmit={async (event) => {
          event.preventDefault();
          setMessage("");
          if (await saveSettings(form)) {
            setMessage(t("admin.set.saved"));
          }
        }}
      >
        <div class="form-grid">
          <Field id="setting-name" label={t("admin.set.businessName")}>
            <input
              id="setting-name"
              value={form.businessName}
              onInput={(event) => update({ businessName: event.currentTarget.value })}
            />
          </Field>
          <Field id="setting-tagline" label={t("admin.set.tagline")}>
            <input
              id="setting-tagline"
              value={form.tagline}
              onInput={(event) => update({ tagline: event.currentTarget.value })}
            />
          </Field>
          <Field id="setting-phone" label={t("admin.set.phone")}>
            <input
              id="setting-phone"
              value={form.phone}
              onInput={(event) => update({ phone: event.currentTarget.value })}
            />
          </Field>
          <Field id="setting-email" label={t("admin.set.email")}>
            <input
              id="setting-email"
              type="email"
              value={form.email}
              onInput={(event) => update({ email: event.currentTarget.value })}
            />
          </Field>
        </div>

        <Field id="setting-address" label={t("admin.set.address")}>
          <input
            id="setting-address"
            value={form.address}
            onInput={(event) => update({ address: event.currentTarget.value })}
          />
        </Field>

        <Field id="setting-notice" label={t("admin.set.notice")}>
          <input
            id="setting-notice"
            value={form.notice}
            onInput={(event) => update({ notice: event.currentTarget.value })}
            data-testid="setting-notice"
          />
        </Field>

        <Field id="setting-pickup" label={t("admin.set.pickupNote")}>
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
          {t("admin.set.orderingOpen")}
        </label>

        {message ? (
          <p class="notice notice-sage" role="status">
            {message}
          </p>
        ) : null}

        <div class="form-actions">
          <Button type="submit" data-testid="settings-save">
            {t("admin.set.save")}
          </Button>
        </div>
      </form>

      <section class="panel">
        <h2>{t("admin.set.demoTitle")}</h2>
        <p class="muted">
          {t("admin.set.demoSignIn")} <strong>{DEMO_EMAIL}</strong>{" "}
          {t("admin.set.demoAnd")} <strong>{DEMO_PASSWORD}</strong>
          {t("admin.set.demoTail")}
        </p>
      </section>

      <section class="panel panel-warm">
        <h2>{t("admin.set.resetTitle")}</h2>
        <p class="muted">{t("admin.set.resetBody")}</p>
        <Button
          variant="danger"
          onClick={() => setConfirmReset(true)}
          data-testid="reset-data"
        >
          {t("admin.set.resetBtn")}
        </Button>
      </section>

      {confirmReset ? (
        <Modal
          title={t("admin.set.resetConfirmTitle")}
          onClose={() => setConfirmReset(false)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setConfirmReset(false)}>
                {t("admin.set.keep")}
              </Button>
              <Button
                variant="danger"
                data-testid="confirm-reset"
                onClick={async () => {
                  setConfirmReset(false);
                  if (await resetDemoData()) {
                    setForm({ ...getDB().settings });
                    setMessage(t("admin.set.restored"));
                  }
                }}
              >
                {t("admin.set.resetConfirmBtn")}
              </Button>
            </>
          }
        >
          <p>{t("admin.set.resetConfirmBody")}</p>
        </Modal>
      ) : null}
    </AdminLayout>
  );
}
