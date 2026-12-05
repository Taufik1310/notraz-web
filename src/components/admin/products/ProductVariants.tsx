
import { AdminButton, AdminInput } from "@/components/admin";
import type { VariantForm } from "./types";

type Props = {
  variants: VariantForm[];
  onChange: (variants: VariantForm[]) => void;
};

export default function ProductVariants({ variants, onChange }: Props) {
  function updateVariant(
    index: number,
    key: keyof VariantForm,
    value: string | number
  ) {
    onChange(
      variants.map((variant, i) =>
        i === index ? { ...variant, [key]: value } : variant
      )
    );
  }

  function addVariant() {
    onChange([...variants, { color: "", size: "", stock: 0 }]);
  }

  function removeVariant(index: number) {
    onChange(variants.filter((_, i) => i !== index));
  }

  return (
    <section className="space-y-4 border-b border-ink/15 pb-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-steel">
          04 / Variants
        </p>
        <h2 className="mt-1 text-lg font-bold uppercase">Varian Produk</h2>
      </div>

      {variants.length === 0 && (
        <p className="text-sm text-steel">
          Belum ada varian. Produk akan menggunakan stok utama.
        </p>
      )}

      {variants.map((variant, index) => (
        <div
          key={variant.id ?? `new-${index}`}
          className="grid grid-cols-1 gap-2 border border-steel/20 p-3 sm:grid-cols-[1fr_1fr_100px_auto]"
        >
          <AdminInput
            placeholder="Warna"
            value={variant.color}
            onChange={(e) => updateVariant(index, "color", e.target.value)}
          />

          <AdminInput
            placeholder="Ukuran"
            value={variant.size}
            onChange={(e) => updateVariant(index, "size", e.target.value)}
          />

          <AdminInput
            type="number"
            min={0}
            placeholder="Stok"
            value={variant.stock}
            onChange={(e) =>
              updateVariant(index, "stock", Number(e.target.value))
            }
          />

          <AdminButton
            type="button"
            variant="danger"
            onClick={() => removeVariant(index)}
            aria-label="Hapus varian"
          >
            Hapus
          </AdminButton>
        </div>
      ))}

      <AdminButton type="button" variant="secondary" onClick={addVariant}>
        + Tambah Varian
      </AdminButton>
    </section>
  );
}
