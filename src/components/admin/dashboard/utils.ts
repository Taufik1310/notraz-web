export const numberFormat = new Intl.NumberFormat("id-ID");

export function formatDashboardDay(value: string) {
  const parts = value.split("-").map(Number);

  if (parts.length === 3 && parts.every(Number.isFinite)) {
    const [year, month, day] = parts;

    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    ) {
      return new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "short",
      }).format(date);
    }
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
  }).format(date);
}