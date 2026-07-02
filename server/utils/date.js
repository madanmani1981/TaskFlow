export function isPastDate(dateValue) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const candidate = new Date(`${dateValue}T00:00:00`);
  return Number.isNaN(candidate.getTime()) || candidate < today;
}
