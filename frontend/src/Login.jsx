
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
    <main className="auth-container">
      <h1>Log in</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="username"
          required
        />

        <label htmlFor="login-password">Master password</label>
        <input
          id="login-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>

      {error && <p role="alert">{error}</p>}

      <p>
        Need an account?{" "}
        <button type="button" onClick={onSwitchToRegister}>
          Register
        </button>
      </p>
    </main>
  );
}

