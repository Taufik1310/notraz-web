
import type { ProductFormDataProps } from "./types";

export default function ProductVisibility({
  form,
  onChange,
}: Pick<ProductFormDataProps, "form" | "onChange">) {
  return (
    <section className="space-y-4 border-b border-ink/15 pb-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-steel">
          06 / Visibility
        </p>
        <h2 className="mt-1 text-lg font-bold uppercase">Publikasi</h2>
      </div>

      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={form.is_featured}
          onChange={(e) => onChange("is_featured", e.target.checked)}
        />
        <span>Featured product</span>
      </label>

      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={form.is_active}
          onChange={(e) => onChange("is_active", e.target.checked)}
        />
        <span>Produk aktif dan ditampilkan di katalog</span>
      </label>
    </section>
  );
}
