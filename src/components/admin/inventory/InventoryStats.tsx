import { AdminStat } from "@/components/admin";
import type { InventoryRowData } from "./types";

type Props = {
  rows: InventoryRowData[];
};

export default function InventoryStats({ rows }: Props) {
  const totalStock = rows.reduce((sum, row) => sum + row.stock, 0);
  const lowStock = rows.filter((row) => row.low && row.stock > 0).length;
  const emptyStock = rows.filter((row) => row.stock <= 0).length;

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      <AdminStat
        label="Total Stok"
        value={totalStock.toLocaleString("id-ID")}
      />

      <AdminStat
        label="Stok Rendah"
        value={lowStock.toLocaleString("id-ID")}
      />

      <div className="col-span-2 lg:col-span-1">
        <AdminStat
          label="Stok Habis"
          value={emptyStock.toLocaleString("id-ID")}
        />
      </div>
    </section>
  );
}