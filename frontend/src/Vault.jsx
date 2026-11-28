
import { useState, useEffect } from "react";
import { loadVault, saveVault } from "./api";
import {
  encryptVault,
  decryptVault,
  generatePassword,
} from "./crypto";

function isSafeUrl(url) {
  return /^https?:\/\//i.test(url);
}

function getPasswordStrength(password) {
  if (!password) return 0;

  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  return score;
}

function getStrengthLabel(score) {
  if (score <= 1) return "Weak";
  if (score === 2) return "Fair";
  if (score <= 4) return "Good";
  return "Strong";
}

function LoadingSkeleton() {
  return (
    <div className="vault-list skeleton-list" aria-label="Loading passwords">
      {[1, 2, 3].map((item) => (
        <div className="vault-card skeleton-card" key={item}>
          <div className="skeleton-heading">
            <div className="skeleton skeleton-icon" />
            <div className="skeleton-lines">
              <div className="skeleton skeleton-title" />
              <div className="skeleton skeleton-subtitle" />
            </div>
          </div>

          <div className="skeleton skeleton-password" />

          <div className="skeleton-actions">
            <div className="skeleton skeleton-button" />
            <div className="skeleton skeleton-button" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Vault({
  token,
  encryptionKey,
  onSessionExpired,
  homeRequest,
}) {
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState("");
  const [visiblePasswords, setVisiblePasswords] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [error, setError] = useState("");
  const [passwordLength, setPasswordLength] = useState(20);
  const [showPassword, setShowPassword] = useState(false);
  const [activeView, setActiveView] = useState("all");
  const [notice, setNotice] = useState("");

  const emptyForm = {
    website: "",
    username: "",
    password: "",
    url: "",
  };

  const [form, setForm] = useState(emptyForm);

  // Load and decrypt the user's vault.
  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const ciphertext = await loadVault(token);

        if (cancelled) return;

        if (ciphertext === null) {
          setEntries([]);
          return;
        }

        const decryptedVault = await decryptVault(
          encryptionKey,
          ciphertext
        );

        if (cancelled) return;

        if (!Array.isArray(decryptedVault.entries)) {
          throw new Error("Unexpected vault format");
        }

        setEntries(
          decryptedVault.entries.map((entry) => ({
            ...entry,
            favorite: entry.favorite === true,
          }))
        );
      } catch (err) {
        if (cancelled) return;

        if (err.status === 401) {
          onSessionExpired();
        } else {
          setLoadFailed(true);
          setError("Failed to load vault");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [token, encryptionKey, onSessionExpired]);

  // Save encrypted vault data to the backend.
  async function persist(nextEntries) {
    if (loadFailed || loading || saving) return false;

    setSaving(true);
    setError("");
    setNotice("");

    try {
      const ciphertext = await encryptVault(encryptionKey, {
        entries: nextEntries,
      });

      await saveVault(token, ciphertext);
      setEntries(nextEntries);

      return true;
    } catch (err) {
      console.error("Save failed", err);

      if (err.status === 401) {
        onSessionExpired();
      } else {
        setError("Failed to save vault");
      }

      return false;
    } finally {
      setSaving(false);
    }
  }

  // Return to the All Passwords homepage.
  function goHome() {
    setActiveView("all");
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setSearch("");
    setShowPassword(false);
    setError("");
    setNotice("");
  }

  // Respond to clicks on the Secure Cloud Vault title.
  useEffect(() => {
    if (homeRequest > 0) {
      goHome();
    }
  }, [homeRequest]);

  function togglePassword(id) {
    setVisiblePasswords((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function openAddForm() {
    setError("");
    setEditingId(null);
    setForm(emptyForm);
    setShowPassword(false);
    setShowForm(true);
  }

  function openEditForm(entry) {
    setError("");
    setEditingId(entry.id);

    setForm({
      website: entry.website,
      username: entry.username,
      password: entry.password,
      url: entry.url || "",
    });

    setShowPassword(false);
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanForm = {
      website: form.website.trim(),
      username: form.username.trim(),
      password: form.password,
      url: form.url.trim(),
    };

    if (
      !cleanForm.website ||
      !cleanForm.username ||
      !cleanForm.password
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    let nextEntries;

    if (editingId !== null) {
      nextEntries = entries.map((entry) =>
        entry.id === editingId
          ? { ...entry, ...cleanForm }
          : entry
      );
    } else {
      nextEntries = [
        ...entries,
        {
          id: crypto.randomUUID(),
          ...cleanForm,
          favorite: false,
        },
      ];
    }

    const success = await persist(nextEntries);

    if (success) {
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      setShowPassword(false);

      setNotice(
        editingId !== null
          ? "Password updated."
          : "Password saved."
      );
    }
  }

  async function deleteEntry(id) {
    if (!window.confirm("Delete this password entry?")) return;

    const nextEntries = entries.filter(
      (entry) => entry.id !== id
    );

    const success = await persist(nextEntries);

    if (success) {
      setVisiblePasswords((current) =>
        current.filter((item) => item !== id)
      );

      setNotice("Password deleted.");
    }
  }

  async function toggleFavorite(entry) {
    const nextEntries = entries.map((item) =>
      item.id === entry.id
        ? { ...item, favorite: !item.favorite }
        : item
    );

    const success = await persist(nextEntries);

    if (success) {
      setNotice(
        entry.favorite
          ? "Removed from favorites."
          : "Added to favorites."
      );
    }
  }

  function handleGeneratePassword() {
    try {
      const password = generatePassword(passwordLength);

      setForm((current) => ({
        ...current,
        password,
      }));

      setShowPassword(true);
      setError("");
    } catch {
      setError("Failed to generate password.");
    }
  }

  // Calculate password statistics.
  const favoriteEntries = entries.filter(
    (entry) => entry.favorite
  );

  const weakEntries = entries.filter(
    (entry) => getPasswordStrength(entry.password) <= 2
  );

  const strongEntries = entries.filter(
    (entry) => getPasswordStrength(entry.password) === 5
  );

  // Filter entries according to the selected sidebar view.
  const baseEntries =
    activeView === "favorites"
      ? favoriteEntries
      : entries;

  const filteredEntries = baseEntries.filter((entry) =>
    `${entry.website} ${entry.username} ${entry.url || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const viewTitles = {
    all: "All Passwords",
    favorites: "Favorites",
    security: "Security Overview",
  };

  if (loading) {
    return (
      <main className="vault-page">
        <div className="vault-loading-heading">
          <div className="skeleton skeleton-title" />
          <div className="skeleton skeleton-subtitle" />
        </div>

        <LoadingSkeleton />
      </main>
    );
  }

  return (
    <main className="vault-layout">
      <aside className="vault-sidebar">
        <div className="sidebar-section-label">
          WORKSPACE
        </div>

        <button
          className={`sidebar-link ${
            activeView === "all" ? "active" : ""
          }`}
          onClick={goHome}
        >
          <span className="sidebar-icon">▦</span>
          <span>All Passwords</span>
          <span className="sidebar-count">
            {entries.length}
          </span>
        </button>

        <button
          className={`sidebar-link ${
            activeView === "favorites" ? "active" : ""
          }`}
          onClick={() => {
            setActiveView("favorites");
            setShowForm(false);
            setSearch("");
          }}
        >
          <span className="sidebar-icon">☆</span>
          <span>Favorites</span>
          <span className="sidebar-count">
            {favoriteEntries.length}
          </span>
        </button>

        <div className="sidebar-section-label sidebar-lower-label">
          SECURITY
        </div>

        <button
          className={`sidebar-link ${
            activeView === "security" ? "active" : ""
          }`}
          onClick={() => {
            setActiveView("security");
            setShowForm(false);
            setSearch("");
          }}
        >
          <span className="sidebar-icon">◈</span>
          <span>Security Overview</span>
        </button>

        <div className="sidebar-bottom">
          <div className="sidebar-security-mark">S</div>
          <p>
            Your vault is encrypted and stored securely.
          </p>
        </div>
      </aside>

      <section className="vault-main">
        <header className="vault-header">
          <div>
            <p className="vault-eyebrow">
              SECURE PASSWORD MANAGER
            </p>

            <button
              type="button"
              className="vault-home-link"
              onClick={goHome}
            >
              My Password Vault
            </button>

            <p className="vault-subtitle">
              Your credentials, organized in one place.
            </p>
          </div>

          <span className="vault-security">
            <span aria-hidden="true">●</span> Cloud connected
          </span>
        </header>

        {error && (
          <p className="vault-message error" role="alert">
            {error}
          </p>
        )}

        {notice && (
          <p className="vault-message success" role="status">
            {notice}
          </p>
        )}

        {activeView === "security" ? (
          <section className="security-dashboard">
            <div className="view-heading">
              <div>
                <span className="vault-eyebrow">
                  YOUR ACCOUNT
                </span>

                <h2>Security Overview</h2>

                <p>
                  Review the strength of your saved passwords.
                </p>
              </div>
            </div>

            <div className="security-stat-grid">
              <article className="security-stat-card">
                <span>Total passwords</span>
                <strong>{entries.length}</strong>
              </article>

              <article className="security-stat-card">
                <span>Strong passwords</span>
                <strong className="stat-good">
                  {strongEntries.length}
                </strong>
              </article>

              <article className="security-stat-card">
                <span>Need attention</span>
                <strong className="stat-warning">
                  {weakEntries.length}
                </strong>
              </article>
            </div>

            <div className="security-advice-card">
              <h3>Password health</h3>

              {entries.length === 0 ? (
                <p>
                  Add passwords to see your security overview.
                </p>
              ) : (
                <>
                  <div className="security-progress">
                    <div
                      style={{
                        width: `${
                          (strongEntries.length / entries.length) * 100
                        }%`,
                      }}
                    />
                  </div>

                  <p>
                    {strongEntries.length} of {entries.length} passwords
                    meet all five checks in the password-strength
                    indicator.
                  </p>

                  {weakEntries.length > 0 && (
                    <p className="security-tip">
                      Consider updating passwords marked Weak or Fair.
                    </p>
                  )}
                </>
              )}
            </div>
          </section>
        ) : (
          <>
            <div className="vault-content-heading">
              <div>
                <h2>{viewTitles[activeView]}</h2>

                <p>
                  {activeView === "favorites"
                    ? "Your most important accounts."
                    : "Manage and organize your saved credentials."}
                </p>
              </div>

              <button
                className="vault-primary"
                onClick={openAddForm}
                disabled={loadFailed || saving}
              >
                + Add Password
              </button>
            </div>

            <section className="vault-toolbar">
              <label className="vault-search">
                <span aria-hidden="true">⌕</span>

                <input
                  type="search"
                  placeholder="Search websites or usernames..."
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  aria-label="Search password entries"
                />
              </label>
            </section>

            <section className="vault-summary">
              <div>
                <span className="vault-summary-label">
                  TOTAL ENTRIES
                </span>

                <strong>{entries.length}</strong>
              </div>

              <p>
                {filteredEntries.length}{" "}
                {filteredEntries.length === 1
                  ? "result"
                  : "results"}{" "}
                found
              </p>
            </section>

            {showForm && (
              <form
                className="vault-form"
                onSubmit={handleSubmit}
              >
                <h2>
                  {editingId !== null
                    ? "Edit Entry"
                    : "Add Password"}
                </h2>

                <label>
                  Website name *
                  <input
                    value={form.website}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        website: event.target.value,
                      })
                    }
                    placeholder="e.g. GitHub"
                    required
                    autoFocus
                  />
                </label>

                <label>
                  Website URL
                  <input
                    type="url"
                    value={form.url}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        url: event.target.value,
                      })
                    }
                    placeholder="https://example.com"
                  />
                </label>

                <label>
                  Username or email *
                  <input
                    value={form.username}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        username: event.target.value,
                      })
                    }
                    required
                    autoComplete="off"
                  />
                </label>

                <label>
                  Password *
                  <div className="password-field">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={(event) =>
                        setForm({
                          ...form,
                          password: event.target.value,
                        })
                      }
                      required
                      autoComplete="new-password"
                    />

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </label>

                {form.password && (
                  <div className="password-strength">
                    <div className="password-strength-heading">
                      <span>Password strength</span>

                      <strong
                        className={`strength-label strength-${getPasswordStrength(
                          form.password
                        )}`}
                      >
                        {getStrengthLabel(
                          getPasswordStrength(form.password)
                        )}
                      </strong>
                    </div>

                    <div className="strength-meter">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <span
                          key={level}
                          className={
                            level <= getPasswordStrength(form.password)
                              ? `strength-filled strength-${getPasswordStrength(
                                  form.password
                                )}`
                              : ""
                          }
                        />
                      ))}
                    </div>
                  </div>
                )}

                <div className="password-generator">
                  <div className="generator-length">
                    <span>Length: {passwordLength}</span>

                    <input
                      type="range"
                      min="12"
                      max="64"
                      value={passwordLength}
                      onChange={(event) =>
                        setPasswordLength(
                          Number(event.target.value)
                        )
                      }
                      aria-label="Generated password length"
                    />
                  </div>

                  <button
                    type="button"
                    className="vault-secondary"
                    onClick={handleGeneratePassword}
                    disabled={saving}
                  >
                    Generate Password
                  </button>
                </div>

                <div className="vault-form-actions">
                  <button
                    type="submit"
                    className="vault-primary"
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save Entry"}
                  </button>

                  <button
                    type="button"
                    className="vault-secondary"
                    onClick={() => {
                      setShowForm(false);
                      setShowPassword(false);
                      setError("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <section className="vault-list">
              {loadFailed ? (
                <div className="vault-empty">
                  <h2>Could not load your vault</h2>
                  <p>
                    Your saved entries were not changed. Log out and
                    try again.
                  </p>
                </div>
              ) : filteredEntries.length === 0 ? (
                <div className="vault-empty">
                  <div className="empty-vault-icon">◇</div>

                  <h2>
                    {activeView === "favorites"
                      ? "No favorites yet"
                      : "No passwords saved yet"}
                  </h2>

                  <p>
                    {activeView === "favorites"
                      ? "Mark a password as a favorite to find it here."
                      : "Add your first credential to get started."}
                  </p>
                </div>
              ) : (
                filteredEntries.map((entry) => (
                  <article
                    className="vault-card"
                    key={entry.id}
                  >
                    <div className="credential-card-heading">
                      <div
                        className="vault-site-icon"
                        aria-hidden="true"
                      >
                        {entry.website.charAt(0).toUpperCase()}
                      </div>

                      <div className="vault-site-info">
                        <h2>{entry.website}</h2>
                        <p>{entry.username}</p>
                      </div>

                      <button
                        type="button"
                        className={`favorite-button ${
                          entry.favorite ? "is-favorite" : ""
                        }`}
                        onClick={() => toggleFavorite(entry)}
                        disabled={saving}
                        aria-label={
                          entry.favorite
                            ? "Remove from favorites"
                            : "Add to favorites"
                        }
                        title={
                          entry.favorite
                            ? "Remove from favorites"
                            : "Add to favorites"
                        }
                      >
                        {entry.favorite ? "★" : "☆"}
                      </button>
                    </div>

                    {entry.url && (
                      <div className="credential-url">
                        {isSafeUrl(entry.url) ? (
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {entry.url}
                          </a>
                        ) : (
                          <span>{entry.url}</span>
                        )}
                      </div>
                    )}

                    <div className="credential-password">
                      <span className="vault-password-label">
                        PASSWORD
                      </span>

                      <code>
                        {visiblePasswords.includes(entry.id)
                          ? entry.password
                          : "••••••••••••"}
                      </code>

                      <button
                        className="password-visibility-button"
                        onClick={() => togglePassword(entry.id)}
                        aria-label={
                          visiblePasswords.includes(entry.id)
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {visiblePasswords.includes(entry.id)
                          ? "Hide"
                          : "Show"}
                      </button>
                    </div>

                    <div className="credential-card-actions">
                      <button
                        className="vault-secondary"
                        onClick={() => openEditForm(entry)}
                        disabled={saving}
                      >
                        Edit
                      </button>

                      <button
                        className="vault-danger"
                        onClick={() => deleteEntry(entry.id)}
                        disabled={saving}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))
              )}
            </section>
          </>
        )}

        <footer className="vault-footer">
          <span>Secure Cloud Vault · Student Project</span>
          <span>Prototype — not for real credentials</span>
        </footer>
      </section>
    </main>
  );
}
