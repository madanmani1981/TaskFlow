export function getTodayInputValue() {
  return new Date().toISOString().slice(0, 10);
}

export function formatDisplayDate(value) {
  return new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'short',
    day: '2-digit'
  }).format(new Date(`${value}T00:00:00`));
}
