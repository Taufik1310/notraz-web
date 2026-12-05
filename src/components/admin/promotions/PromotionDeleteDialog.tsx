import { AdminConfirm } from "@/components/admin";
import type { Promo } from "./types";

type Props = {
  target: Promo | null;
  loading: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function PromotionDeleteDialog({
  target,
  loading,
  onCancel,
  onConfirm,
}: Props) {
  return (
    <AdminConfirm
      open={target !== null}
      title="Delete Campaign?"
      description={
        target
          ? `Campaign "${target.title}" will be permanently deleted. This action cannot be undone.`
          : ""
      }
      confirmLabel="Delete Campaign"
      loading={loading}
      onCancel={onCancel}
      onConfirm={onConfirm}
    />
  );
}