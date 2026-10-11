
import { useState } from "react";
import "./App.css";

const initialEntries = [
  {
    id: 1,
    website: "GitHub",
    username: "student@example.com",
    password: "demo-github-password",
    url: "https://github.com",
  },
  {
    id: 2,
    website: "Google",
    username: "student@example.com",
    password: "demo-google-password",
    url: "https://google.com",
  },
  {
    id: 3,
    website: "Amazon",
    username: "shopper@example.com",
    password: "demo-amazon-password",
    url: "https://amazon.com",
  },
];

export default function Vault() {
  const [entries, setEntries] = useState(initialEntries);
  const [search, setSearch] = useState("");
  const [visiblePasswords, setVisiblePasswords] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const emptyForm = {
    website: "",
    username: "",
    password: "",
    url: "",
  };

  const [form, setForm] = useState(emptyForm);

  const filteredEntries = entries.filter((entry) =>
    `${entry.website} ${entry.username} ${entry.url}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function togglePassword(id) {
    setVisiblePasswords((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEditForm(entry) {
    setEditingId(entry.id);
    setForm({
      website: entry.website,
      username: entry.username,
      password: entry.password,
      url: entry.url,
    });
    setShowForm(true);
  }

  function handleSubmit(event) {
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
      return;
    }

    if (editingId !== null) {
      setEntries((current) =>
        current.map((entry) =>
          entry.id === editingId
            ? { ...entry, ...cleanForm }
            : entry
        )
      );
    } else {
      setEntries((current) => [
        ...current,
        { id: Date.now(), ...cleanForm },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  function deleteEntry(id) {
    if (!window.confirm("Delete this password entry?")) return;

    setEntries((current) =>
      current.filter((entry) => entry.id !== id)
    );
    setVisiblePasswords((current) =>
      current.filter((item) => item !== id)
    );
  }

  return (
    <main className="vault-page">
      <header className="vault-header">
        <div>
          <p className="vault-eyebrow">SECURE PASSWORD MANAGER</p>
          <h1>My Password Vault</h1>
          <p className="vault-subtitle">
            Your credentials, organized in one place.
          </p>
        </div>

        <span className="vault-security">
          <span aria-hidden="true">●</span> Local demo
        </span>
      </header>

      <section className="vault-toolbar">
        <label className="vault-search">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Search websites or usernames..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search password entries"
          />
        </label>

        <button className="vault-primary" onClick={openAddForm}>
          + Add Password
        </button>
      </section>

      <section className="vault-summary">
        <div>
          <span className="vault-summary-label">TOTAL ENTRIES</span>
          <strong>{entries.length}</strong>
        </div>
        <p>
          {filteredEntries.length}{" "}
          {filteredEntries.length === 1 ? "result" : "results"} found
        </p>
      </section>

      {showForm && (
        <form className="vault-form" onSubmit={handleSubmit}>
          <h2>
            {editingId !== null ? "Edit Entry" : "Add Password"}
          </h2>

          <label>
            Website name *
            <input
              value={form.website}
              onChange={(event) =>
                setForm({ ...form, website: event.target.value })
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
                setForm({ ...form, url: event.target.value })
              }
              placeholder="https://example.com"
            />
          </label>

          <label>
            Username or email *
            <input
              value={form.username}
              onChange={(event) =>
                setForm({ ...form, username: event.target.value })
              }
              required
              autoComplete="off"
            />
          </label>

          <label>
            Password *
            <input
              type="password"
              value={form.password}
              onChange={(event) =>
                setForm({ ...form, password: event.target.value })
              }
              required
              autoComplete="new-password"
            />
          </label>

          <div className="vault-form-actions">
            <button type="submit" className="vault-primary">
              Save Entry
            </button>
            <button
              type="button"
              className="vault-secondary"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <section className="vault-list">
        {filteredEntries.length === 0 ? (
          <div className="vault-empty">
            <h2>No entries found</h2>
            <p>Try another search or add a password.</p>
          </div>
        ) : (
          filteredEntries.map((entry) => (
            <article className="vault-card" key={entry.id}>
              <div className="vault-card-top">
                <div className="vault-site-icon" aria-hidden="true">
                  {entry.website.charAt(0).toUpperCase()}
                </div>

                <div className="vault-site-info">
                  <h2>{entry.website}</h2>
                  <p>{entry.username}</p>
                  {entry.url && (
                    <a
                      href={entry.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {entry.url}
                    </a>
                  )}
                </div>
              </div>

              <div className="vault-password-row">
                <span className="vault-password-label">PASSWORD</span>
                <code>
                  {visiblePasswords.includes(entry.id)
                    ? entry.password
                    : "••••••••••••"}
                </code>

                <button
                  className="vault-secondary"
                  onClick={() => togglePassword(entry.id)}
                  aria-label={
                    visiblePasswords.includes(entry.id)
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {visiblePasswords.includes(entry.id) ? "Hide" : "Show"}
                </button>
              </div>

              <div className="vault-card-actions">
                <button
                  className="vault-secondary"
                  onClick={() => openEditForm(entry)}
                >
                  Edit
                </button>
                <button
                  className="vault-danger"
                  onClick={() => deleteEntry(entry.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      <footer className="vault-footer">
        <span>SecureVault · Student Project</span>
        <span>Prototype — not for real credentials</span>
      </footer>
    </main>
  );
}
