import type { ReportProduct } from "./types";

export function getLocalDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getDaysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return getLocalDate(date);
}

export function getTopProduct(products: ReportProduct[]) {
  return [...products].sort((a, b) => b.clicks - a.clicks)[0] ?? null;
}

export function createReportCsv(products: ReportProduct[]) {
  const rows = [
    ["Nama Produk", "Harga", "Klik"],
    ...products.map((item) => [
      item.name ?? "",
      item.price ?? "",
      item.clicks,
    ]),
  ];

  return "\uFEFF" + rows
    .map((row) =>
      row
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\r\n");
}