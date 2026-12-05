
import type { ProductFormDataProps } from "./types";

export default function ProductDropSettings({
  form,
  onChange,
}: Pick<ProductFormDataProps, "form" | "onChange">) {
  return (
    <section className="space-y-4 border-b border-ink/15 pb-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-steel">
          03 / Release
        </p>
        <h2 className="mt-1 text-lg font-bold uppercase">Coming Soon</h2>
      </div>

      <label className="flex items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={form.is_coming_soon}
          onChange={(e) => onChange("is_coming_soon", e.target.checked)}
        />
        <span>Tampilkan produk di bagian Coming Soon</span>
      </label>

      <div>
        <label
          htmlFor="drop_date"
          className="mb-2 block text-sm font-medium"
        >
          Tanggal rilis
        </label>
        <input
          id="drop_date"
          type="date"
          className="w-full border border-steel/30 bg-white px-3 py-2 text-sm disabled:bg-paper"
          value={form.drop_date}
          onChange={(e) => onChange("drop_date", e.target.value)}
          disabled={!form.is_coming_soon}
        />
        <p className="mt-1 text-xs text-steel">
          Opsional. Kosongkan jika tanggal rilis belum ditentukan.
        </p>
      </div>
    </section>
  );
}
