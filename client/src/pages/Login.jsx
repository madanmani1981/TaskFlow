import { useState } from 'react';
import { LogIn } from 'lucide-react';
import Alert from '../components/Alert.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { loginUser } from '../services/authService.js';

export default function Login() {
  const { setAuth } = useAuth();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const result = await loginUser(credentials);
      setAuth({ token: result.token, user: result.user });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-panel" aria-labelledby="login-title">
        <div>
          <p className="eyebrow">TaskFlow</p>
          <h1 id="login-title">Sign in to manage tasks</h1>
        </div>

        <Alert type="error" message={error} />

        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={credentials.email}
              onChange={(event) => setCredentials({ ...credentials, email: event.target.value })}
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={credentials.password}
              onChange={(event) => setCredentials({ ...credentials, password: event.target.value })}
              required
            />
          </label>
          <button className="primary-button" type="submit" disabled={isLoading}>
            <LogIn aria-hidden="true" />
            Login
          </button>
        </form>
      </section>
    </main>
  );
}
