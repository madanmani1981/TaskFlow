import { useMemo, useState } from 'react';
import { KeyRound } from 'lucide-react';
import Alert from '../components/Alert.jsx';
import AuthLayout from '../components/AuthLayout.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import PasswordField from '../components/PasswordField.jsx';
import PasswordStrength from '../components/PasswordStrength.jsx';
import { resetPassword } from '../services/authService.js';
import { isStrongPassword } from '../utils/validation.js';

export default function ResetPassword({ navigate, token: initialToken = '' }) {
  const [form, setForm] = useState({ token: initialToken, password: '', confirmPassword: '' });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const isValid = useMemo(
    () => form.token && isStrongPassword(form.password) && form.password === form.confirmPassword,
    [form]
  );

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    try {
      await resetPassword(form);
      setSuccess('Password reset successful. Redirecting to login.');
      window.setTimeout(() => navigate('login'), 1500);
    } catch (requestError) {
      setError({ message: requestError.message, details: requestError.details });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout eyebrow="Set new password" title="Reset Password">
      <Alert type="success" message={success} />
      <Alert type="error" message={error?.message} details={error?.details || []} />

      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          Reset Token
          <input value={form.token} onChange={(event) => updateField('token', event.target.value)} required />
        </label>

        <PasswordField
          label="New Password"
          value={form.password}
          onChange={(value) => updateField('password', value)}
          autoComplete="new-password"
        />
        <PasswordStrength password={form.password} />

        <PasswordField
          label="Confirm Password"
          value={form.confirmPassword}
          onChange={(value) => updateField('confirmPassword', value)}
          autoComplete="new-password"
        />

        {form.confirmPassword && form.password !== form.confirmPassword && (
          <span className="field-error">Passwords do not match</span>
        )}

        <button className="primary-button" type="submit" disabled={!isValid || isLoading}>
          {isLoading ? <LoadingSpinner label="Resetting" /> : <KeyRound aria-hidden="true" />}
          Reset Password
        </button>
      </form>

      <button className="link-button" type="button" onClick={() => navigate('login')}>
        Back to Login
      </button>
    </AuthLayout>
  );
}
