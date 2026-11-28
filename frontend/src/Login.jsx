
import { useState } from "react";
import { getSalt, loginUser } from "./api";
import { deriveKeys, fromBase64 } from "./crypto";

export default function Login({ onSwitchToRegister, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const saltResult = await getSalt(email.trim());
      const salt = fromBase64(saltResult.salt);
      const keys = await deriveKeys(password, salt);
      const result = await loginUser(email.trim(), keys.auth_key);

      setPassword("");

      onLoginSuccess({
        email: email.trim(),
        token: result.token,
        encryptionKey: keys.encrypt_key,
      });
    } catch (err) {
      setError(err.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-brand">
        <div className="brand-mark">S</div>
        <h1>Secure Cloud Vault</h1>
        <p>Your secrets. Your control.</p>
      </section>

      <section className="auth-container">
        <div className="auth-heading">
          <span className="auth-eyebrow">WELCOME BACK</span>
          <h2>Sign in</h2>
          <p>Access your private password vault.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />

          <label htmlFor="login-password">Master password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter your master password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Unlock your vault"}
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?{" "}
          <button type="button" onClick={onSwitchToRegister}>
            Create one
          </button>
        </p>
      </section>

      <footer className="auth-footer">
        Your credentials belong to you.
      </footer>
    </main>
  );
}

