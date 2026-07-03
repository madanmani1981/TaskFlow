export default function LoadingSpinner({ label = 'Loading' }) {
  return (
    <span className="loading-spinner" aria-label={label}>
      <span />
    </span>
  );
}
