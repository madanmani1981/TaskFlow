import { useMemo, useState } from 'react';
import { Mail } from 'lucide-react';
import Alert from '../components/Alert.jsx';
import AuthLayout from '../components/AuthLayout.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import { forgotPassword } from '../services/authService.js';
import { isValidEmail } from '../utils/validation.js';

export default function ForgotPassword({ navigate }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [resetToken, setResetToken] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const isValid = useMemo(() => isValidEmail(email), [email]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setResetToken('');
    setIsLoading(true);

    try {
      const result = await forgotPassword(email);
      setSuccess('Reset instructions generated. Use the local development token below.');
      setResetToken(result.resetToken);
    } catch (requestError) {
      setError({ message: requestError.message, details: requestError.details });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout eyebrow="Account recovery" title="Forgot Password">
      <Alert type="success" message={success} />
      <Alert type="error" message={error?.message} details={error?.details || []} />

      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          Email Address
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>

        {resetToken && (
          <div className="reset-token-box">
            <span>Local reset token</span>
            <code>{resetToken}</code>
            <button className="secondary-button" type="button" onClick={() => navigate('reset-password', { token: resetToken })}>
              Continue to Reset
            </button>
          </div>
        )}

        <button className="primary-button" type="submit" disabled={!isValid || isLoading}>
          {isLoading ? <LoadingSpinner label="Sending" /> : <Mail aria-hidden="true" />}
          Send Reset Link
        </button>
      </form>

      <button className="link-button" type="button" onClick={() => navigate('login')}>
        Back to Login
      </button>
    </AuthLayout>
  );
}
