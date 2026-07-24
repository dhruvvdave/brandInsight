import { useState } from "react";
import LoginPage from "./LoginPage";
import Dashboard from "./dashboard/Dashboard";
import { clearToken, getToken } from "./auth";

export default function App() {
  const [authed, setAuthed] = useState(() => Boolean(getToken()));

  if (!authed) {
    return <LoginPage onLogin={() => setAuthed(true)} />;
  }

  return (
    <Dashboard
      onLogout={() => {
        clearToken();
        setAuthed(false);
      }}
    />
  );
}
