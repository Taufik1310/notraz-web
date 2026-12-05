import { AdminConfirm } from "@/components/admin";
import type { Category } from "@/lib/api";

type Props = {
  target: Category | null;
  loading: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function CategoryDeleteDialog({
  target,
  loading,
  onCancel,
  onConfirm,
}: Props) {
  return (
    <AdminConfirm
      open={target !== null}
      title="Delete Category?"
      description={
        target
          ? `Kategori "${target.name}" akan dihapus. Produk di dalamnya akan menjadi tanpa kategori.`
          : ""
      }
      confirmLabel="Delete Category"
      loading={loading}
      onCancel={onCancel}
      onConfirm={onConfirm}
    />
  );
}