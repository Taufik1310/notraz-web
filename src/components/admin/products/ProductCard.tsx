import Link from "next/link";
import { rupiah } from "@/lib/api";
import type { Product } from "./types";
import { formatProductNumber, getProductStockStatus } from "./utils";

type Props = {
  product: Product;
  deleting: boolean;
  onDelete: (product: Product) => void;
};

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider ${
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
      className={`text-xs font-bold tabular-nums ${
        status === "empty"
          ? "text-red-600"
          : status === "low"
            ? "text-amber-700"
            : "text-black"
      }`}
    >
      {formatProductNumber(stock)} unit
    </span>
  );
}

export default function ProductCard({
  product,
  deleting,
  onDelete,
}: Props) {
  return (
    <article className="border border-black/10 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="wrap-break-word text-sm font-bold">
            {product.name}
          </p>

          <p className="mt-1 text-[10px] text-black/45">
            {product.category?.name ?? "Tanpa kategori"}
          </p>
        </div>

        <StatusBadge active={product.is_active} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-y border-black/10 py-3">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-wider text-black/40">
            Harga
          </p>
          <p className="mt-1 text-xs font-semibold">
            {rupiah(product.price)}
          </p>
        </div>

        <div>
          <p className="text-[9px] font-bold uppercase tracking-wider text-black/40">
            Stok
          </p>
          <div className="mt-1">
            <StockLabel stock={product.total_stock} />
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-[10px] text-black/40">
          ID #{product.id}
        </span>

        <div className="flex items-center gap-2">
          <Link
            href={`/admin/products/${product.id}`}
            className="inline-flex min-h-9 items-center border border-black/15 px-4 text-[10px] font-bold uppercase tracking-wider transition hover:bg-black hover:text-white"
          >
            Edit
          </Link>

          <button
            type="button"
            onClick={() => onDelete(product)}
            disabled={deleting}
            className="inline-flex min-h-9 items-center border border-red-200 px-4 text-[10px] font-bold uppercase tracking-wider text-red-600 transition hover:bg-red-600 hover:text-white disabled:opacity-40"
          >
            {deleting ? "Menghapus..." : "Hapus"}
          </button>
        </div>
      </div>
    </article>
  );
}