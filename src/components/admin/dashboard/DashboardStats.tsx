import type { DashboardStat } from "./types";
import { numberFormat } from "./utils";

type Props = {
  stats: DashboardStat[];
};

export default function DashboardStats({ stats }: Props) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
          STORE OVERVIEW
        </p>

        <span className="text-[10px] text-neutral-400">
          01 / OVERVIEW
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <article
            key={stat.label}
            className="border border-neutral-200 bg-white p-4 transition-colors hover:border-neutral-400 sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                {stat.label}
              </p>

              <span className="text-[10px] text-neutral-400">
                0{index + 1}
              </span>
            </div>

            <p className="mt-5 text-3xl font-semibold tracking-[-0.06em] text-neutral-950 sm:text-4xl">
              {numberFormat.format(stat.value)}
            </p>

            <p className="mt-2 text-xs text-neutral-500">
              {stat.note}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}