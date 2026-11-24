
import { useState } from "react";
import Vault from "./Vault";
import Login from "./Login";
import Register from "./Register";
import { logoutUser } from "./api";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("login");
  const [session, setSession] = useState(null);

  function handleLoginSuccess(sessionData) {
    setSession(sessionData);
    setScreen("vault");
  }

  async function handleLogout() {
    const token = session.token;
    try {
      await logoutUser(token);
    } catch {
      setSession(null);
      setScreen("login");
    }
    setSession(null);
    setScreen("login");
  }

  function handleSessionExpired() {
    setSession(null);
    setScreen("login");
  }

  if (screen === "register") {
    return (
      <Register onSwitchToLogin={() => setScreen("login")} />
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
    <div>
      <button className="vault-secondary" onClick={handleLogout}>
        Log out
      </button>
      <Vault
        token={session.token}
        encryptionKey={session.encryptionKey}
        onSessionExpired={handleSessionExpired}
      />
    </div>
  );
}

export default App;

