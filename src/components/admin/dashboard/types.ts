export type DashboardData = {
  active_products: number;
  categories: number;
  total_stock: number;
  clicks_30d: number;

  clicks_per_day: {
    day: string;
    total: number;
  }[];

  top_products: {
    name: string;
    total: number;
  }[];

  needs_attention: {
    id: number;
    name: string;
    stock: number;
    status: string;
  }[];
};

export type DashboardStat = {
  label: string;
  value: number;
  note: string;
};