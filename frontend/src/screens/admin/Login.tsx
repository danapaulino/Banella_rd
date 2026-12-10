import { useEffect, useState } from "preact/hooks";

import { Brandmark } from "../../components/Brandmark";
import { Button } from "../../components/Button";
import { Field } from "../../components/Field";
import { useT } from "../../lib/i18n";
import { navigate } from "../../lib/router";
import {
  DEMO_EMAIL,
  DEMO_PASSWORD,
  login,
  useSession,
} from "../../lib/store";

export function Login() {
  const session = useSession();
  const t = useT();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (session) {
      navigate("/admin");
    }
  }, [session]);

  return (
    <div class="login-page">
      <div class="login-card">
        <a class="login-brand" href="#/" aria-label={t("brand.home")}>
          <Brandmark />
        </a>
        <p class="eyebrow">{t("login.ownerApp")}</p>
        <h1>{t("login.title")}</h1>
        <p class="muted">{t("login.subtitle")}</p>

        <form
          class="stack"
          onSubmit={async (event) => {
            event.preventDefault();
            setError("");
            setBusy(true);
            const ok = await login(email, password);
            setBusy(false);
            if (ok) {
              navigate("/admin");
            } else {
              setError(t("login.error"));
            }
          }}
        >
          <Field id="login-email" label={t("login.email")}>
            <input
              id="login-email"
              type="email"
              autocomplete="username"
              value={email}
              onInput={(event) => setEmail(event.currentTarget.value)}
              placeholder="demo@example.com"
              data-testid="login-email"
            />
          </Field>
          <Field id="login-password" label={t("login.password")}>
            <input
              id="login-password"
              type="password"
              autocomplete="current-password"
              value={password}
              onInput={(event) => setPassword(event.currentTarget.value)}
              placeholder="demo1234"
              data-testid="login-password"
            />
          </Field>

          {error ? <p class="form-error">{error}</p> : null}

          <Button type="submit" block data-testid="login-submit" disabled={busy}>
            {busy ? t("login.signingIn") : t("login.submit")}
          </Button>
        </form>

        <p class="login-hint">
          {t("login.hint")} <strong>{DEMO_EMAIL}</strong> /{" "}
          <strong>{DEMO_PASSWORD}</strong>
        </p>

        <a class="back-link" href="#/">
          {t("login.back")}
        </a>
      </div>
    </div>
  );
}
