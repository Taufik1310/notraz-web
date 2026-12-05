import type { DashboardData } from "./types";
import { formatDashboardDay, numberFormat } from "./utils";

type Props = {
  clicks: DashboardData["clicks_per_day"];
};

function EmptyState() {
  return (
    <div className="flex min-h-36 flex-col items-center justify-center border border-dashed border-neutral-200 px-4 text-center">
      <span className="mb-2 text-xl text-neutral-300">—</span>

      <p className="text-xs text-neutral-500">
        Belum ada data aktivitas klik.
      </p>
    </div>
  );
}

export default function DashboardClickChart({ clicks }: Props) {
  const maxClicks = Math.max(
    1,
    ...clicks.map((item) => Number(item.total))
  );

  const totalClicks = clicks.reduce(
    (sum, item) => sum + Number(item.total),
    0
  );

  return (
    <section className="border border-neutral-200 bg-white">
      {/* HEADER */}
      <div className="flex flex-col gap-4 border-b border-neutral-200 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
            PERFORMANCE / 02
          </p>

          <h2 className="mt-2 text-lg font-semibold tracking-tight text-neutral-950">
            Aktivitas Buy Now
          </h2>

          <p className="mt-1 text-xs leading-relaxed text-neutral-500">
            Distribusi klik harian selama periode laporan.
          </p>
        </div>

        <div className="sm:text-right">
          <p className="text-3xl font-semibold tracking-[-0.06em] text-neutral-950">
            {numberFormat.format(totalClicks)}
          </p>

          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
            Total klik pada grafik
          </p>
        </div>
      </div>

      {/* CHART */}
      {clicks.length === 0 ? (
        <div className="p-4 sm:p-5">
          <EmptyState />
        </div>
      ) : (
        <div className="p-4 sm:p-5">
          <div
            className="flex h-44 items-end gap-1 sm:h-56 sm:gap-2"
            role="img"
            aria-label="Grafik jumlah klik Buy Now per hari"
          >
            {clicks.map((item) => {
              const total = Number(item.total);

              const height =
                total === 0
                  ? 3
                  : Math.max((total / maxClicks) * 100, 5);

              return (
                <div
                  key={item.day}
                  className="group relative flex h-full min-w-0 flex-1 items-end"
                  title={`${formatDashboardDay(item.day)}: ${numberFormat.format(total)} klik`}
                >
                  {/* TOOLTIP */}
                  <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap bg-neutral-950 px-2.5 py-1.5 text-[10px] text-white group-hover:block">
                    {formatDashboardDay(item.day)}
                    {" · "}
                    {numberFormat.format(total)} klik
                  </div>

                  {/* BAR */}
                  <div
                    className={`w-full transition-opacity duration-200 group-hover:opacity-60 ${
                      total === 0
                        ? "bg-neutral-200"
                        : "bg-neutral-950"
                    }`}
                    style={{
                      height: `${height}%`,
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* DATE LABELS */}
          <div className="mt-4 flex justify-between border-t border-neutral-200 pt-3 text-[10px] text-neutral-500">
            <span>{formatDashboardDay(clicks[0].day)}</span>

            <span>
              {formatDashboardDay(clicks[clicks.length - 1].day)}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}