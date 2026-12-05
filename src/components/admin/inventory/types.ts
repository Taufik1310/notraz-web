export type InventoryRowData = {
  product_id: number;
  variant_id: number | null;
  name: string;
  label: string | null;
  stock: number;
  low: boolean;
};

export type StockFilter = "all" | "low" | "empty";