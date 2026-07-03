export default function Forbidden({ navigate }) {
  return (
    <main className="status-page">
      <section>
        <p className="eyebrow">403</p>
        <h1>Access Forbidden</h1>
        <button className="primary-button" type="button" onClick={() => navigate('login')}>
          Back to Login
        </button>
      </section>
    </main>
  );
}
