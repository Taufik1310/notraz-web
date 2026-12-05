import type { ProductDeleteTarget } from "./types";

type Props = {
  product: ProductDeleteTarget | null;
  loading: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ProductDeleteDialog({
  product,
  loading,
  onCancel,
  onConfirm,
}: Props) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onCancel();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-product-title"
        className="w-full max-w-md border border-black/10 bg-white p-6"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-600">
          Catalog / Delete
        </p>

        <h2
          id="delete-product-title"
          className="mt-3 text-xl font-black tracking-tight"
        >
          Hapus Produk?
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-black/60">
          Produk <strong className="text-black">{product.name}</strong> akan
          dihapus. Tindakan ini tidak dapat dibatalkan.
        </p>

        <div className="mt-7 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="min-h-11 border border-black/15 px-5 text-xs font-bold uppercase tracking-wider disabled:opacity-40"
          >
            Batal
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="min-h-11 bg-red-600 px-5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Menghapus..." : "Ya, Hapus Produk"}
          </button>
        </div>
      </section>
    </div>
  );
}