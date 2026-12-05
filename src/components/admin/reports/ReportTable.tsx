import { rupiah } from "@/lib/api";
import { AdminEmptyState } from "@/components/admin";
import type { ReportProduct } from "./types";

type Props = {
  products: ReportProduct[];
  loading: boolean;
};

export default function ReportTable({ products, loading }: Props) {
  if (loading) {
    return (
      <div className="space-y-3 py-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-14 animate-pulse bg-neutral-200"
          />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <AdminEmptyState
        title="Belum ada data laporan"
        description="Tidak ada aktivitas produk pada periode yang dipilih."
      />
    );
  }

  return (
    <>
      <div className="space-y-0 md:hidden">
        {products.map((product, index) => (
          <article
            key={`${product.name ?? "product"}-${index}`}
            className="border-b border-neutral-200 py-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-bold text-neutral-950">
                  {product.name ?? "Produk tanpa nama"}
                </p>
                <p className="mt-1 text-sm text-neutral-500">
                  {product.price !== null
                    ? rupiah(product.price)
                    : "Harga tidak tersedia"}
                </p>
              </div>

              <p className="shrink-0 text-xl font-black tabular-nums">
                {product.clicks.toLocaleString("id-ID")}
                <span className="ml-1 text-xs font-medium text-neutral-500">
                  KLIK
                </span>
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-neutral-300 text-xs uppercase tracking-wider text-neutral-500">
              <th className="py-4 pr-4">Produk</th>
              <th className="py-4 pr-4">Harga</th>
              <th className="py-4 text-right">Klik</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product, index) => (
              <tr
                key={`${product.name ?? "product"}-${index}`}
                className="border-b border-neutral-200"
              >
                <td className="py-4 pr-4 font-semibold">
                  {product.name ?? "Produk tanpa nama"}
                </td>
                <td className="py-4 pr-4 text-sm text-neutral-600">
                  {product.price !== null
                    ? rupiah(product.price)
                    : "—"}
                </td>
                <td className="py-4 text-right font-bold tabular-nums">
                  {product.clicks.toLocaleString("id-ID")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}