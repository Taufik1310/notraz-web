import Link from "next/link";
import { rupiah } from "@/lib/api";
import type { Product } from "./types";
import { formatProductNumber, getProductStockStatus } from "./utils";

type Props = {
  products: Product[];
  deletingId: number | null;
  onDelete: (product: Product) => void;
};

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wider ${
        active
          ? "border-black bg-black text-white"
          : "border-black/15 text-black/45"
      }`}
    >
      <span className={`h-1.5 w-1.5 ${active ? "bg-white" : "bg-black/30"}`} />
      {active ? "Aktif" : "Nonaktif"}
    </span>
  );
}

function StockLabel({ stock }: { stock: number }) {
  const status = getProductStockStatus(stock);

  return (
    <span
      className={`text-xs font-semibold ${
        status === "empty"
          ? "text-red-600"
          : status === "low"
            ? "text-amber-700"
            : "text-black/70"
      }`}
    >
      {formatProductNumber(stock)} unit
    </span>
  );
}

export default function ProductTable({
  products,
  deletingId,
  onDelete,
}: Props) {
  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-190 text-left text-sm">
        <thead>
          <tr className="border-b border-black/10 text-[10px] font-bold uppercase tracking-wider text-black/45">
            <th className="px-4 py-4">Produk</th>
            <th className="px-4 py-4">Kategori</th>
            <th className="px-4 py-4">Harga</th>
            <th className="px-4 py-4">Stok</th>
            <th className="px-4 py-4">Status</th>
            <th className="px-4 py-4 text-right">Aksi</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-black/10">
          {products.map((product) => (
            <tr
              key={product.id}
              className="transition hover:bg-[#F7F7F5]"
            >
              <td className="px-4 py-4">
                <p className="font-bold">{product.name}</p>
                <p className="mt-1 text-[10px] text-black/40">
                  ID #{product.id}
                </p>
              </td>

              <td className="px-4 py-4 text-xs text-black/60">
                {product.category?.name ?? "Tanpa kategori"}
              </td>

              <td className="px-4 py-4 text-xs font-semibold">
                {rupiah(product.price)}
              </td>

              <td className="px-4 py-4">
                <StockLabel stock={product.total_stock} />
              </td>

              <td className="px-4 py-4">
                <StatusBadge active={product.is_active} />
              </td>

              <td className="px-4 py-4">
                <div className="flex items-center justify-end gap-3">
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="border border-black/15 px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition hover:bg-black hover:text-white"
                  >
                    Edit
                  </Link>

                  <button
                    type="button"
                    onClick={() => onDelete(product)}
                    disabled={deletingId === product.id}
                    className="px-2 py-2 text-[10px] font-bold uppercase tracking-wider text-red-600 hover:text-red-800 disabled:opacity-40"
                  >
                    {deletingId === product.id ? "Menghapus..." : "Hapus"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}