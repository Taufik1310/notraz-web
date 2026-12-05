import {
  AdminImagePreview,
  AdminBadge,
} from "@/components/admin";

import type { Promo } from "./types";
import { dateLabel } from "./utils";

type Props = {
  promo: Promo;
  index: number;
  busy: boolean;
  onEdit: (promo: Promo) => void;
  onToggle: (promo: Promo) => void;
  onDelete: (promo: Promo) => void;
};

export default function PromotionCard({
  promo,
  index,
  busy,
  onEdit,
  onToggle,
  onDelete,
}: Props) {
  return (
    <article className="border border-black/10 bg-white">
      <div className="grid grid-cols-[104px_1fr] gap-3 p-3">
        <AdminImagePreview
          src={promo.image_url}
          alt={promo.title}
          aspect="video"
        />

        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="text-[9px] font-bold text-black/35">
              {String(index + 1).padStart(2, "0")}
            </span>

            <AdminBadge
              status={promo.is_active ? "active" : "inactive"}
            >
              {promo.is_active ? "Aktif" : "Nonaktif"}
            </AdminBadge>
          </div>

          <h3 className="wrap-break-word text-sm font-black uppercase tracking-tight">
            {promo.title}
          </h3>

          <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-black/45">
            {promo.description || "No description"}
          </p>
        </div>
      </div>

      <div className="border-t border-black/10 px-3 py-3">
        <p className="text-[9px] uppercase tracking-wider text-black/40">
          {dateLabel(promo.starts_at)} — {dateLabel(promo.ends_at)}
        </p>

        <div className="mt-3 flex flex-wrap gap-4">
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
      </div>
    </article>
  );
}