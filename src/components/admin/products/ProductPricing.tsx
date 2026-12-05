
import { AdminField, AdminInput } from "@/components/admin";
import type { ProductFormDataProps } from "./types";

type Props = Pick<ProductFormDataProps, "form" | "onChange"> & {
  hasVariants: boolean;
};

export default function ProductPricing({
  form,
  onChange,
  hasVariants,
}: Props) {
  return (
    <section className="space-y-5 border-b border-ink/15 pb-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-steel">
          02 / Harga & Stok
        </p>
        <h2 className="mt-1 text-lg font-bold uppercase">Penjualan</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <AdminField label="Harga (Rp)" required>
          <AdminInput
            type="number"
            min={0}
            value={form.price}
            onChange={(e) => onChange("price", e.target.value)}
            required
          />
        </AdminField>

        <AdminField label="Stok produk tanpa varian">
          <AdminInput
            type="number"
            min={0}
            value={form.stock}
            onChange={(e) => onChange("stock", e.target.value)}
            disabled={hasVariants}
          />
        </AdminField>
      </div>

      {hasVariants && (
        <p className="text-xs text-steel">
          Stok dikelola melalui masing-masing varian produk.
        </p>
      )}
    </section>
  );
}
