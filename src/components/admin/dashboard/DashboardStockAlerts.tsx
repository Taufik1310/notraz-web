import Link from "next/link";
import type { DashboardData } from "./types";
import { numberFormat } from "./utils";

type Props = {
  products: DashboardData["needs_attention"];
};

function EmptyState() {
  return (
    <div className="flex min-h-36 flex-col items-center justify-center border border-dashed border-neutral-200 px-4 text-center">
      <span className="mb-2 text-xl text-neutral-300">—</span>

      <p className="text-xs text-neutral-500">
        Semua stok produk dalam kondisi aman.
      </p>
    </div>
  );
}

export default function DashboardStockAlerts({
  products,
}: Props) {
  const attentionCount = products.length;

  return (
    <section className="min-w-0 border border-neutral-200 bg-white">
      {/* HEADER */}
      <div className="flex items-start justify-between gap-3 border-b border-neutral-200 p-4 sm:p-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
            INVENTORY / 04
          </p>

          <h2 className="mt-2 text-lg font-semibold tracking-tight text-neutral-950">
            Perlu perhatian
          </h2>

          <p className="mt-1 text-xs text-neutral-500">
            Produk dengan stok rendah atau habis.
          </p>
        </div>

        <span
          className={`shrink-0 border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider ${
            attentionCount > 0
              ? "border-amber-300 bg-amber-50 text-amber-800"
              : "border-neutral-200 text-neutral-500"
          }`}
        >
          {attentionCount} item
        </span>
      </div>

      {/* CONTENT */}
      <div className="p-4 sm:p-5">
        {products.length === 0 ? (
          <EmptyState />
        ) : (
          <div>
            {products.map((product) => {
              const soldOut = product.status === "sold_out";

              return (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 border-b border-neutral-100 py-3 first:pt-0 last:border-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`h-2 w-2 shrink-0 ${
                        soldOut ? "bg-red-600" : "bg-amber-500"
                      }`}
                    />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-neutral-900">
                        {product.name}
                      </p>

                      <p
                        className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.12em] ${
                          soldOut
                            ? "text-red-600"
                            : "text-amber-700"
                        }`}
                      >
                        {soldOut ? "Stok habis" : "Stok rendah"}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-lg font-semibold tracking-tight text-neutral-950">
                      {numberFormat.format(product.stock)}
                    </p>

                    <p className="text-[9px] uppercase tracking-wider text-neutral-400">
                      Unit
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* INVENTORY LINK */}
        <Link
          href="/admin/inventory"
          className="mt-5 flex min-h-11 items-center justify-between border-t border-neutral-200 pt-4 text-xs font-semibold text-neutral-900 transition hover:text-neutral-500"
        >
          <span>Buka manajemen inventori</span>

          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}