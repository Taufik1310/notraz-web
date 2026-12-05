
import { AdminField, AdminInput, AdminTextarea } from "@/components/admin";
import type { ProductFormDataProps } from "./types";

export default function ProductBasicInfo({
  form,
  categories,
  onChange,
}: ProductFormDataProps) {
  return (
    <section className="space-y-5 border-b border-ink/15 pb-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-steel">
          01 / Informasi
        </p>
        <h2 className="mt-1 text-lg font-bold uppercase">Detail Produk</h2>
      </div>

      <AdminField label="Nama produk" required>
        <AdminInput
          value={form.name}
          onChange={(e) => onChange("name", e.target.value)}
          placeholder="Nama produk"
          required
        />
      </AdminField>

      <AdminField label="Kategori">
        <select
          className="w-full border border-steel/30 bg-white px-3 py-2 text-sm"
          value={form.category_id}
          onChange={(e) => onChange("category_id", e.target.value)}
        >
          <option value="">Tanpa kategori</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </AdminField>

      <AdminField label="Deskripsi">
        <AdminTextarea
          rows={4}
          value={form.description}
          onChange={(e) => onChange("description", e.target.value)}
          placeholder="Deskripsi produk"
        />
      </AdminField>

      <AdminField label="Perawatan / spesifikasi bahan">
        <AdminTextarea
          rows={3}
          value={form.care_info}
          onChange={(e) => onChange("care_info", e.target.value)}
          placeholder="Informasi bahan dan perawatan"
        />
      </AdminField>

      <AdminField label="Link Shopee">
        <AdminInput
          type="url"
          value={form.shopee_url}
          onChange={(e) => onChange("shopee_url", e.target.value)}
          placeholder="https://shopee.co.id/..."
        />
      </AdminField>
    </section>
  );
}
