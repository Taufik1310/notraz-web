import type { Product } from "./types";
import { formatProductNumber } from "./utils";

type Props = {
  products: Product[];
};

export default function ProductStats({ products }: Props) {
  const activeProducts = products.filter(
    (product) => product.is_active
  ).length;

  const totalStock = products.reduce(
    (sum, product) => sum + product.total_stock,
    0
  );

  const stats = [
    {
      label: "Total Produk",
      value: products.length,
      note: "Hasil yang ditampilkan",
    },
    {
      label: "Produk Aktif",
      value: activeProducts,
      note: "Dari hasil pencarian",
    },
    {
      label: "Stok Tersedia",
      value: totalStock,
      note: "Unit dari hasil pencarian",
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`border border-black/10 bg-white p-4 sm:p-5 ${
            index === 2 ? "col-span-2 sm:col-span-1" : ""
          }`}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-black/45">
            {stat.label}
          </p>

          <p className="mt-3 text-2xl font-black tracking-tight tabular-nums">
            {formatProductNumber(stat.value)}
          </p>

          <p className="mt-1 text-[10px] text-black/40">
            {stat.note}
          </p>
        </div>
      ))}
    </section>
  );
}