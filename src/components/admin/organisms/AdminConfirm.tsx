
type AdminConfirmProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  loading?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function AdminConfirm({
  open,
  title,
  description,
  confirmLabel = "Hapus",
  loading = false,
  onCancel,
  onConfirm,
}: AdminConfirmProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
      role="presentation"
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="admin-confirm-title"
        className="w-full max-w-md border border-black/10 bg-white p-6 shadow-2xl"
      >
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-red-600">
          Confirmation Required
        </p>

        <h2
          id="admin-confirm-title"
          className="mt-3 text-xl font-bold uppercase tracking-tight"
        >
          {title}
        </h2>

        <p className="mt-3 text-sm leading-6 text-black/55">
          {description}
        </p>

        <div className="mt-8 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="min-h-11 border border-black/15 px-5 text-xs font-bold uppercase tracking-wider"
          >
            Batal
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="min-h-11 bg-red-600 px-5 text-xs font-bold uppercase tracking-wider text-white disabled:opacity-50"
          >
            {loading ? "Memproses..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
