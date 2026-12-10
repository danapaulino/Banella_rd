import { useEffect, useState } from "preact/hooks";

import { Brandmark } from "../../components/Brandmark";
import { Button } from "../../components/Button";
import { Field } from "../../components/Field";
import { navigate } from "../../lib/router";
import {
  DEMO_EMAIL,
  DEMO_PASSWORD,
  login,
  useSession,
} from "../../lib/store";

export function Login() {
  const session = useSession();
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
        <a class="login-brand" href="#/" aria-label="BANELLA home">
          <Brandmark />
        </a>
        <p class="eyebrow">Owner app</p>
        <h1>Sign in</h1>
        <p class="muted">Manage orders, products, and pickups.</p>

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
              setError("That email or password is not right.");
            }
          }}
        >
          <Field id="login-email" label="Email">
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
          <Field id="login-password" label="Password">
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
            {busy ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <p class="login-hint">
          Demo account: <strong>{DEMO_EMAIL}</strong> /{" "}
          <strong>{DEMO_PASSWORD}</strong>
        </p>

        <a class="back-link" href="#/">
          ← Back to the bakery
        </a>
      </div>
    </div>
  );
}
