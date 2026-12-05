export type ReportProduct = {
  name: string | null;
  price: number | null;
  clicks: number;
};

export type ReportData = {
  from: string;
  to: string;
  total_clicks: number;
  products: ReportProduct[];
};