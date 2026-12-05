import { AdminButton } from "@/components/admin";

type Props = {
    from: string;
    to: string;
    loading: boolean;
    onFromChange: (value: string) => void;
    onToChange: (value: string) => void;
    onExport: () => void;
    onReset: () => void;
    maxDate: string;
};

export default function ReportDateFilter({
  from,
  to,
  loading,
  onFromChange,
  onToChange,
  onExport,
  onReset,
  maxDate,
}: Props) {
  return (
    <section className="space-y-4 border-y border-neutral-300 py-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.18em]">
          Periode Laporan
        </p>

        <AdminButton
          type="button"
          variant="secondary"
          onClick={onReset}
          disabled={loading}
        >
          30 Hari Terakhir
        </AdminButton>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]">
        <label className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Dari tanggal
          </span>
          <input
            type="date"
            value={from}
            max={to}
            onChange={(event) => onFromChange(event.target.value)}
            className="min-h-11 w-full border border-neutral-300 bg-white px-3 text-sm"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Sampai tanggal
          </span>
          <input
            type="date"
            value={to}
            min={from}
            onChange={(event) => onToChange(event.target.value)}
            max={maxDate}
            className="min-h-11 w-full border border-neutral-300 bg-white px-3 text-sm"
          />
        </label>

        <div className="flex items-end">
          <AdminButton
            type="button"
            onClick={onExport}
            disabled={loading}
            className="w-full"
          >
            Export CSV
          </AdminButton>
        </div>
      </div>
    </section>
  );
}