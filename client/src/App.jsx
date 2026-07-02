import { useEffect, useMemo, useState } from 'react';
import { ClipboardCheck, LogOut } from 'lucide-react';
import Dashboard from './pages/Dashboard.jsx';
import Login from './pages/Login.jsx';
import { AuthContext } from './hooks/useAuth.js';
import { logoutUser } from './services/authService.js';

const storageKey = 'taskflow-auth';

export default function App() {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (auth) {
      localStorage.setItem(storageKey, JSON.stringify(auth));
    } else {
      localStorage.removeItem(storageKey);
    }
  }, [auth]);

  const authValue = useMemo(() => ({ auth, setAuth }), [auth]);

  async function handleLogout() {
    if (auth?.token) {
      await logoutUser(auth.token).catch(() => null);
    }
    setAuth(null);
  }

  return (
    <AuthContext.Provider value={authValue}>
      <div className="app-shell">
        {auth ? (
          <>
            <header className="topbar">
              <div className="brand">
                <ClipboardCheck aria-hidden="true" />
                <span>TaskFlow</span>
              </div>
              <div className="user-area">
                <span>{auth.user.name}</span>
                <button className="icon-button" type="button" onClick={handleLogout} aria-label="Logout">
                  <LogOut aria-hidden="true" />
                </button>
              </div>
            </header>
            <Dashboard />
          </>
        ) : (
          <Login />
        )}
      </div>
    </AuthContext.Provider>
  );
}
