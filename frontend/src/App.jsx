
import { useState } from "react";
import Vault from "./Vault";
import Login from "./Login";
import Register from "./Register";
import { logoutUser } from "./api";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("login");
  const [session, setSession] = useState(null);
  const [homeRequest, setHomeRequest] = useState(0);

  function handleLoginSuccess(sessionData) {
    setSession(sessionData);
    setScreen("vault");
  }

  async function handleLogout() {
    const token = session.token;

    try {
      await logoutUser(token);
    } catch (err) {
      console.error("Logout request failed:", err);
    }

    setSession(null);
    setScreen("login");
  }

  function handleSessionExpired() {
    setSession(null);
    setScreen("login");
  }

  function handleGoHome() {
    setHomeRequest((current) => current + 1);
  }

  if (screen === "register") {
    return (
      <Register
        onSwitchToLogin={() => setScreen("login")}
      />
    );
  }

  if (screen === "login") {
    return (
      <Login
        onSwitchToRegister={() => setScreen("register")}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <div className="app-shell">
      <nav className="app-nav">
        <button
          type="button"
          className="app-nav-brand"
          onClick={handleGoHome}
          aria-label="Go to homepage"
        >
          <div className="nav-brand-mark">S</div>
          <span>Secure Cloud Vault</span>
        </button>

        <div className="app-nav-account">
          <div className="account-profile">
            <div className="account-avatar">
              {(session.email || "A").charAt(0).toUpperCase()}
            </div>

            <div className="account-details">
              <span className="account-label">
                SIGNED IN AS
              </span>
              <span className="account-email">
                {session.email || "Account"}
              </span>
            </div>
          </div>

          <button
            className="nav-logout"
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
      </nav>

      <Vault
        token={session.token}
        encryptionKey={session.encryptionKey}
        onSessionExpired={handleSessionExpired}
        homeRequest={homeRequest}
      />
    </div>
  );
}

export default App;
