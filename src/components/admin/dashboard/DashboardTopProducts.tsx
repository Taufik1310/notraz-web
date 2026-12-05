import type { DashboardData } from "./types";
import { numberFormat } from "./utils";

type Props = {
  products: DashboardData["top_products"];
};

function EmptyState() {
  return (
    <div className="flex min-h-36 flex-col items-center justify-center border border-dashed border-neutral-200 px-4 text-center">
      <span className="mb-2 text-xl text-neutral-300">—</span>

      <p className="text-xs text-neutral-500">
        Belum ada data produk populer.
      </p>
    </div>
  );
}

export default function DashboardTopProducts({
  products,
}: Props) {
  const maxProductClicks = Math.max(
    1,
    ...products.map((product) => Number(product.total))
  );

  return (
    <section className="min-w-0 border border-neutral-200 bg-white">
      {/* HEADER */}
      <div className="flex items-start justify-between gap-3 border-b border-neutral-200 p-4 sm:p-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
            PRODUCT PERFORMANCE / 03
          </p>

          <h2 className="mt-2 text-lg font-semibold tracking-tight text-neutral-950">
            Produk populer
          </h2>

          <p className="mt-1 text-xs text-neutral-500">
            Peringkat berdasarkan klik Buy Now.
          </p>
        </div>

        <span className="shrink-0 border border-neutral-200 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-neutral-500">
          Top products
        </span>
      </div>

      {/* CONTENT */}
      <div className="p-4 sm:p-5">
        {products.length === 0 ? (
          <EmptyState />
        ) : (
          <ol className="divide-y divide-neutral-200">
            {products.map((item, index) => {
              const percentage =
                (Number(item.total) / maxProductClicks) * 100;

              return (
                <li
                  key={`${item.name}-${index}`}
                  className="py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    {/* RANK */}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-neutral-200 text-[10px] font-semibold text-neutral-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* PRODUCT DATA */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <p className="truncate text-sm font-medium text-neutral-900">
                          {item.name}
                        </p>

                        <strong className="shrink-0 text-sm font-semibold text-neutral-950">
                          {numberFormat.format(item.total)}
                        </strong>
                      </div>

                      {/* PROGRESS */}
                      <div className="mt-2 h-1 overflow-hidden bg-neutral-100">
                        <div
                          className="h-full bg-neutral-950 transition-all duration-300"
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}