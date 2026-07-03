export default function NotFound({ navigate }) {
  return (
    <main className="status-page">
      <section>
        <p className="eyebrow">404</p>
        <h1>Page Not Found</h1>
        <button className="primary-button" type="button" onClick={() => navigate('login')}>
          Go Home
        </button>
      </section>
    </main>
  );
}
