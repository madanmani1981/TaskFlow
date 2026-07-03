import { ClipboardCheck } from 'lucide-react';

export default function AuthLayout({ eyebrow, title, children }) {
  return (
    <main className="login-page">
      <section className="login-panel auth-panel" aria-labelledby="auth-title">
        <div className="auth-heading">
          <div className="brand-mark">
            <ClipboardCheck aria-hidden="true" />
          </div>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1 id="auth-title">{title}</h1>
          </div>
        </div>
        {children}
      </section>
    </main>
  );
}
