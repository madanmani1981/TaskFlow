import { getPasswordStrength } from '../utils/validation.js';

export default function PasswordStrength({ password }) {
  const strength = getPasswordStrength(password);

  return (
    <div className="password-strength" aria-live="polite">
      <div className="strength-track">
        <span className={`strength-bar ${strength.tone}`} style={{ width: `${Math.max(strength.score, 1) * 20}%` }} />
      </div>
      <span>{strength.label} password</span>
    </div>
  );
}
