export function formatProductNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

export function getProductStockStatus(stock: number) {
  if (stock <= 0) return "empty";
  if (stock <= 5) return "low";
  return "available";
}

export function getProductError(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Terjadi kesalahan. Silakan coba lagi.";
}