import type { Category } from "@/lib/api";
import {
  AdminEmptyState,
  AdminLoading,
} from "@/components/admin";

import CategoryCard from "./CategoryCard";

type Props = {
  items: Category[];
  loading: boolean;
  busyId: number | null;
  onSave: (category: Category, name: string) => void;
  onToggle: (category: Category) => void;
  onDelete: (category: Category) => void;
};

export default function CategoryList({
  items,
  loading,
  busyId,
  onSave,
  onToggle,
  onDelete,
}: Props) {
  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between border-b border-black pb-3">
        <div>
          <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-black/45">
            Catalog Archive
          </p>

          <h2 className="text-xl font-black uppercase tracking-[-0.04em]">
            All Categories
          </h2>

          <p className="mt-1 text-xs text-black/45">
            {items.length} kategori terdaftar
          </p>
        </div>
      </div>

      {loading ? (
        <AdminLoading rows={4} />
      ) : items.length === 0 ? (
        <AdminEmptyState
          title="No Categories Yet"
          description="Tambahkan kategori pertama melalui form di atas."
        />
      ) : (
        <div className="border-t border-black/15">
          {items.map((category: Category) => (
            <CategoryCard
              key={category.id}
              category={category}
              busy={busyId === category.id}
              onSave={onSave}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}