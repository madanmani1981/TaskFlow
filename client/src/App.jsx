import { useEffect, useMemo, useState } from 'react';
import { ClipboardCheck, LogOut, UserCircle } from 'lucide-react';
import Dashboard from './pages/Dashboard.jsx';
import Forbidden from './pages/Forbidden.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import Login from './pages/Login.jsx';
import NotFound from './pages/NotFound.jsx';
import Register from './pages/Register.jsx';
import ResetPassword from './pages/ResetPassword.jsx';
import Toast from './components/Toast.jsx';
import { AuthContext } from './hooks/useAuth.js';
import { logoutUser } from './services/authService.js';
import { decodeJwt } from './utils/validation.js';

const storageKey = 'taskflow-auth';
const sessionStorageKey = 'taskflow-session-auth';

function getInitialRoute() {
  const params = new URLSearchParams(window.location.search);
  if (window.location.pathname.includes('reset-password')) {
    return { name: 'reset-password', params: { token: params.get('token') || '' } };
  }

  const routeName = window.location.hash.replace('#/', '') || 'login';
  return { name: routeName, params: {} };
}

export default function App() {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem(storageKey) || sessionStorage.getItem(sessionStorageKey);
    return stored ? JSON.parse(stored) : null;
  });
  const [route, setRoute] = useState(getInitialRoute);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (auth) {
      const storage = auth.rememberMe ? localStorage : sessionStorage;
      const otherStorage = auth.rememberMe ? sessionStorage : localStorage;
      storage.setItem(auth.rememberMe ? storageKey : sessionStorageKey, JSON.stringify(auth));
      otherStorage.removeItem(auth.rememberMe ? sessionStorageKey : storageKey);
      setRoute({ name: 'dashboard', params: {} });
    } else {
      localStorage.removeItem(storageKey);
      sessionStorage.removeItem(sessionStorageKey);
    }
  }, [auth]);

  useEffect(() => {
    if (!auth?.token) return undefined;
    const payload = decodeJwt(auth.token);
    if (!payload?.exp) return undefined;
    const delay = Math.max(payload.exp * 1000 - Date.now(), 0);
    const timer = window.setTimeout(() => {
      setAuth(null);
      setToast({ type: 'error', message: 'Session expired. Please login again.' });
      setRoute({ name: 'login', params: {} });
    }, delay);
    return () => window.clearTimeout(timer);
  }, [auth]);

  useEffect(() => {
    function handleSessionExpired() {
      setAuth(null);
      setToast({ type: 'error', message: 'Session expired. Please login again.' });
      setRoute({ name: 'login', params: {} });
    }

    window.addEventListener('taskflow:session-expired', handleSessionExpired);
    return () => window.removeEventListener('taskflow:session-expired', handleSessionExpired);
  }, []);

  const authValue = useMemo(() => ({ auth, setAuth }), [auth]);

  function navigate(name, params = {}) {
    setRoute({ name, params });
    const hashRoutes = ['login', 'register', 'forgot-password', 'reset-password', 'dashboard'];
    if (hashRoutes.includes(name)) {
      window.history.replaceState(null, '', `#/${name}`);
    }
  }

  async function handleLogout() {
    if (auth?.token) {
      await logoutUser(auth.token).catch(() => null);
    }
    setAuth(null);
    setToast({ type: 'success', message: 'Logged out successfully' });
    navigate('login');
  }

  function renderRoute() {
    if (auth && route.name === 'dashboard') {
      return <Dashboard />;
    }

    if (auth && ['login', 'register', 'forgot-password', 'reset-password'].includes(route.name)) {
      return <Dashboard />;
    }

    if (!auth && route.name === 'dashboard') {
      return <Forbidden navigate={navigate} />;
    }

    if (route.name === 'register') return <Register navigate={navigate} />;
    if (route.name === 'forgot-password') return <ForgotPassword navigate={navigate} />;
    if (route.name === 'reset-password') return <ResetPassword navigate={navigate} token={route.params.token} />;
    if (route.name === 'login') return <Login navigate={navigate} />;
    return <NotFound navigate={navigate} />;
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
                <UserCircle aria-hidden="true" />
                <span>{auth.user.firstName} {auth.user.lastName}</span>
                <button className="icon-button" type="button" onClick={handleLogout} aria-label="Logout">
                  <LogOut aria-hidden="true" />
                </button>
              </div>
            </header>
            {renderRoute()}
          </>
        ) : (
          renderRoute()
        )}
        <Toast toast={toast} onClose={() => setToast(null)} />
      </div>
    </AuthContext.Provider>
  );
}
