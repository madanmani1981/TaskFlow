export default function StatsCard({ label, value, tone }) {
  return (
    <article className={`stats-card ${tone}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}
