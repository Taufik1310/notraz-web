import { AdminStat } from "@/components/admin";
import type { ReportData } from "./types";
import { getTopProduct } from "./utils";

type Props = {
  data: ReportData;
};

export default function ReportStats({ data }: Props) {
  const topProduct = getTopProduct(data.products);

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      <AdminStat
        label="Total Klik"
        value={data.total_clicks.toLocaleString("id-ID")}
      />

      <AdminStat
        label="Produk Dilaporkan"
        value={data.products.length.toLocaleString("id-ID")}
      />

      <div className="col-span-2 lg:col-span-1">
        <AdminStat
          label="Produk Terpopuler"
          value={topProduct?.name ?? "—"}
        />
      </div>
    </section>
  );
}