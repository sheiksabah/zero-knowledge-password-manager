
import { useState } from "react";
import Vault from "./Vault";
import Login from "./Login";
import Register from "./Register";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("login");
  const [session, setSession] = useState(null);

  function handleLoginSuccess(sessionData) {
    setSession(sessionData);
    setScreen("vault");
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

  function handleLogout() {
    setSession(null);
    setScreen("login");
  }

  return (
    <div>
      <button className="vault-secondary" onClick={handleLogout}>
        Log out
      </button>
      <Vault
        token={session.token}
        encryptionKey={session.encryptionKey}
        onSessionExpired={handleLogout}
      />
    </div>
  );
}

export default App;

