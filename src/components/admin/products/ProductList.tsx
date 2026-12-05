import Link from "next/link";
import type { Product } from "./types";
import ProductCard from "./ProductCard";
import ProductTable from "./ProductTable";

type Props = {
  products: Product[];
  deletingId: number | null;
  onDelete: (product: Product) => void;
};

export default function ProductList({
  products,
  deletingId,
  onDelete,
}: Props) {
  return (
    <>
      <ProductTable
        products={products}
        deletingId={deletingId}
        onDelete={onDelete}
      />

      <div className="space-y-3 md:hidden">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            deleting={deletingId === product.id}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  );
}

export function ProductEmptyState({ search }: { search: string }) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center border border-dashed border-black/20 px-5 text-center">
      <span className="text-4xl text-black/25">⌕</span>

      <h3 className="mt-3 text-sm font-bold">
        {search ? "Produk tidak ditemukan" : "Belum ada produk"}
      </h3>

      <p className="mt-1 max-w-xs text-xs leading-relaxed text-black/45">
        {search
          ? "Coba gunakan kata kunci lain."
          : "Mulai tambahkan produk pertama ke katalog NOTRAZ."}
      </p>

      {!search && (
        <Link
          href="/admin/products/new"
          className="mt-5 inline-flex min-h-10 items-center bg-black px-5 text-xs font-bold text-white transition hover:bg-black/75"
        >
          + Tambah Produk
        </Link>
      )}
    </div>
  );
}