export function dateInputValue(value: string | null) {
  if (!value) return "";
  return value.slice(0, 10);
}

export function dateLabel(value: string | null) {
  if (!value) return "No date";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Invalid date";

  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function getErrorMessage(
  error: unknown,
  fallback: string
) {
  return error instanceof Error ? error.message : fallback;
}