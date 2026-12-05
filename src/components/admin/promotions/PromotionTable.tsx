import {
  AdminImagePreview,
  AdminBadge,
  AdminDataTable,
} from "@/components/admin";

import type { Promo } from "./types";
import { dateLabel } from "./utils";

type Props = {
  items: Promo[];
  busyId: number | null;
  onEdit: (promo: Promo) => void;
  onToggle: (promo: Promo) => void;
  onDelete: (promo: Promo) => void;
};

export default function PromotionTable({
  items,
  busyId,
  onEdit,
  onToggle,
  onDelete,
}: Props) {
  const columns = [
    {
      key: "campaign",
      label: "Campaign",
      render: (promo: Promo) => (
        <div className="flex min-w-60 items-center gap-3">
          <div className="w-20 shrink-0">
            <AdminImagePreview
              src={promo.image_url}
              alt={promo.title}
              aspect="video"
            />
          </div>

          <div className="min-w-0">
            <p className="font-bold uppercase tracking-tight">
              {promo.title}
            </p>

            <p className="mt-1 line-clamp-2 max-w-xs text-xs text-black/45">
              {promo.description || "No description"}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "period",
      label: "Campaign Period",
      render: (promo: Promo) => (
        <div className="text-xs leading-5 text-black/60">
          <p>{dateLabel(promo.starts_at)}</p>
          <p>{dateLabel(promo.ends_at)}</p>
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (promo: Promo) => (
        <AdminBadge
          status={promo.is_active ? "active" : "inactive"}
        >
          {promo.is_active ? "Aktif" : "Nonaktif"}
        </AdminBadge>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (promo: Promo) => {
        const busy = busyId === promo.id;

        return (
          <div className="flex items-center gap-3 whitespace-nowrap">
            <button
              type="button"
              onClick={() => onEdit(promo)}
              className="text-[10px] font-bold uppercase underline underline-offset-4"
            >
              Edit
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() => onToggle(promo)}
              className="text-[10px] font-bold uppercase underline underline-offset-4 disabled:opacity-40"
            >
              {busy
                ? "..."
                : promo.is_active
                  ? "Deactivate"
                  : "Activate"}
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() => onDelete(promo)}
              className="text-[10px] font-bold uppercase text-red-600 underline underline-offset-4 disabled:opacity-40"
            >
              Delete
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <AdminDataTable
      columns={columns}
      data={items}
      getRowKey={(promo: Promo) => promo.id}
      emptyMessage="No promotions found."
    />
  );
}