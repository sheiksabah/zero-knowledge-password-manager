import { useState } from "react";
import { registerUser } from "./api";
import { deriveKeys, genSalt, toBase64 } from "./crypto";

export default function Register({ onSwitchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length === 0) {
      setError("Enter a master password.");
      return;
    }

    setLoading(true);

    try {
      const salt = genSalt();
      const keys = await deriveKeys(password, salt);

      await registerUser(
        email.trim(),
        toBase64(salt),
        keys.auth_key
      );

      setMessage("Registration successful. You can now log in.");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message || "Registration failed.");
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
          <span className="auth-eyebrow">GET STARTED</span>
          <h2>Create your account</h2>
          <p>Set up your private password vault.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="register-email">Email address</label>
          <input
            id="register-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="register-password">Master password</label>
          <input
            id="register-password"
            type="password"
            placeholder="Create a master password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
          />

          <label htmlFor="confirm-password">Confirm master password</label>
          <input
            id="confirm-password"
            type="password"
            placeholder="Enter your password again"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
            required
          />

          {error && <p className="auth-error" role="alert">{error}</p>}
          {message && <p className="auth-success" role="status">{message}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <button type="button" onClick={onSwitchToLogin}>
            Sign in
          </button>
        </p>
      </section>

      <footer className="auth-footer">
        Your credentials belong to you.
      </footer>
    </main>
  );
}
