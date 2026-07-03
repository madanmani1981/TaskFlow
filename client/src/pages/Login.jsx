import { useState } from 'react';
import { LogIn } from 'lucide-react';
import Alert from '../components/Alert.jsx';
import AuthLayout from '../components/AuthLayout.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import PasswordField from '../components/PasswordField.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { loginUser } from '../services/authService.js';

export default function Login({ navigate }) {
  const { setAuth } = useAuth();
  const [credentials, setCredentials] = useState({ loginId: '', password: '', rememberMe: false });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const isValid = credentials.loginId.trim() && credentials.password;

  async function handleSubmit(event) {
    event.preventDefault();
    if (!isValid || isLoading) return;
    setError(null);
    setIsLoading(true);

    try {
      const result = await loginUser(credentials);
      setAuth({ token: result.token, user: result.user, rememberMe: credentials.rememberMe });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout eyebrow="Welcome back" title="Sign in to TaskFlow">
      <Alert type="error" message={error} />

      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          Username / Email
          <input
            value={credentials.loginId}
            onChange={(event) => setCredentials({ ...credentials, loginId: event.target.value })}
            autoComplete="username"
            required
          />
        </label>

        <PasswordField
          label="Password"
          value={credentials.password}
          onChange={(value) => setCredentials({ ...credentials, password: value })}
        />

        <div className="auth-options">
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={credentials.rememberMe}
              onChange={(event) => setCredentials({ ...credentials, rememberMe: event.target.checked })}
            />
            Remember me
          </label>
          <button className="link-button" type="button" onClick={() => navigate('forgot-password')}>
            Forgot Password?
          </button>
        </div>

        <button className="primary-button" type="submit" disabled={!isValid || isLoading}>
          {isLoading ? <LoadingSpinner label="Signing in" /> : <LogIn aria-hidden="true" />}
          Login
        </button>
      </form>

      <button className="link-button" type="button" onClick={() => navigate('register')}>
        Create a new account
      </button>
    </AuthLayout>
  );
}
