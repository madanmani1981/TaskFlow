import { useEffect, useMemo, useState } from 'react';
import { UserPlus } from 'lucide-react';
import Alert from '../components/Alert.jsx';
import AuthLayout from '../components/AuthLayout.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import PasswordField from '../components/PasswordField.jsx';
import PasswordStrength from '../components/PasswordStrength.jsx';
import { registerUser } from '../services/authService.js';
import { isStrongPassword, isValidEmail } from '../utils/validation.js';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  username: '',
  phone: '',
  password: '',
  confirmPassword: '',
  acceptedTerms: false
};

export default function Register({ navigate }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const errors = useMemo(() => {
    const nextErrors = {};
    if (form.email && !isValidEmail(form.email)) nextErrors.email = 'Enter a valid email address';
    if (form.password && !isStrongPassword(form.password)) nextErrors.password = 'Use 8+ chars with uppercase, lowercase, and a number';
    if (form.confirmPassword && form.password !== form.confirmPassword) nextErrors.confirmPassword = 'Passwords do not match';
    return nextErrors;
  }, [form]);

  const isValid =
    form.firstName &&
    form.lastName &&
    form.email &&
    form.username &&
    form.password &&
    form.confirmPassword &&
    form.acceptedTerms &&
    Object.keys(errors).length === 0;

  useEffect(() => {
    if (!success) return undefined;
    const timer = window.setTimeout(() => navigate('login'), 1800);
    return () => window.clearTimeout(timer);
  }, [success, navigate]);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    try {
      await registerUser(form);
      setSuccess('Registration successful. Redirecting to login.');
      setForm(initialForm);
    } catch (requestError) {
      setError({ message: requestError.message, details: requestError.details });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout eyebrow="Create account" title="Register for TaskFlow">
      <Alert type="success" message={success} />
      <Alert type="error" message={error?.message} details={error?.details || []} />

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            First Name
            <input value={form.firstName} onChange={(event) => updateField('firstName', event.target.value)} required />
          </label>
          <label>
            Last Name
            <input value={form.lastName} onChange={(event) => updateField('lastName', event.target.value)} required />
          </label>
        </div>

        <label>
          Email
          <input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} required />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>

        <div className="form-grid">
          <label>
            Username
            <input value={form.username} onChange={(event) => updateField('username', event.target.value)} required />
          </label>
          <label>
            Phone Number
            <input value={form.phone} onChange={(event) => updateField('phone', event.target.value)} />
          </label>
        </div>

        <PasswordField
          label="Password"
          value={form.password}
          onChange={(value) => updateField('password', value)}
          autoComplete="new-password"
        />
        <PasswordStrength password={form.password} />
        {errors.password && <span className="field-error">{errors.password}</span>}

        <PasswordField
          label="Confirm Password"
          value={form.confirmPassword}
          onChange={(value) => updateField('confirmPassword', value)}
          autoComplete="new-password"
        />
        {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={form.acceptedTerms}
            onChange={(event) => updateField('acceptedTerms', event.target.checked)}
          />
          I accept the terms and conditions
        </label>

        <button className="primary-button" type="submit" disabled={!isValid || isLoading}>
          {isLoading ? <LoadingSpinner label="Registering" /> : <UserPlus aria-hidden="true" />}
          Register
        </button>
      </form>

      <button className="link-button" type="button" onClick={() => navigate('login')}>
        Already have an account? Login
      </button>
    </AuthLayout>
  );
}
