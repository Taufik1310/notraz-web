import type { InventoryRowData } from "./types";

export function getInventoryKey(row: InventoryRowData) {
  return `${row.product_id}-${row.variant_id ?? "product"}`;
}

export function getInventoryError(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Terjadi kesalahan. Silakan coba lagi.";
}

export function filterInventory(
  rows: InventoryRowData[],
  search: string,
  filter: "all" | "low" | "empty"
) {
  const keyword = search.trim().toLowerCase();

  return rows.filter((row) => {
    const matchesSearch =
      !keyword ||
      row.name.toLowerCase().includes(keyword) ||
      (row.label ?? "").toLowerCase().includes(keyword);

    const matchesFilter =
      filter === "all" ||
      (filter === "low" && row.low && row.stock > 0) ||
      (filter === "empty" && row.stock <= 0);

    return matchesSearch && matchesFilter;
  });
}