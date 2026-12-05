
"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin";
import {
  AdminError,
  AdminPageHeading,
} from "@/components/admin";

import {
  ReportStats,
  ReportDateFilter,
  ReportTable,
  getLocalDate,
  getDaysAgo,
  createReportCsv,
} from "@/components/admin/reports";

import type { ReportData } from "@/components/admin/reports";

function formatDate(value: string) {
  if (!value) return "-";

  return new Date(`${value}T00:00:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ReportsPage() {
  const [from, setFrom] = useState(getDaysAgo(29));
  const [to, setTo] = useState(getLocalDate());

  const [data, setData] = useState<ReportData | null>(null);
  const [error, setError] = useState("");
  const [loadedRange, setLoadedRange] = useState("");

  const currentRange = `${from}_${to}`;
  const loading = loadedRange !== currentRange;

  useEffect(() => {
    let active = true;
    const range = `${from}_${to}`;

    adminFetch<ReportData>(
      `/reports?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`
    )
      .then((result) => {
        if (!active) return;

        setData(result);
        setError("");
        setLoadedRange(range);
      })
      .catch((err: unknown) => {
        if (!active) return;

        setData(null);
        setError(
          err instanceof Error
            ? err.message
            : "Gagal memuat laporan."
        );
        setLoadedRange(range);
      });

    return () => {
      active = false;
    };
  }, [from, to]);

  function exportCsv() {
    if (!data || !data.products.length || loading) return;

    const csv = createReportCsv(data.products);
    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `laporan-notraz-${data.from}_${data.to}.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }

  function retry() {
    setLoadedRange("");
    setError("");
  }

  function resetDate() {
    setFrom(getDaysAgo(29));
    setTo(getLocalDate());
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 pb-10">
      <AdminPageHeading
        eyebrow="PERFORMANCE ANALYTICS"
        title="Reports"
        description="Pantau performa klik Buy Now produk NOTRAZ."
      />

      <ReportDateFilter
        from={from}
        to={to}
        loading={loading}
        onFromChange={setFrom}
        onToChange={setTo}
        onExport={exportCsv}
        onReset={resetDate}
        maxDate={getLocalDate()}
      />

      <p className="text-xs text-neutral-500">
        Periode laporan: {formatDate(from)} – {formatDate(to)}
      </p>

      {error && (
        <AdminError
          message={error}
          onRetry={retry}
        />
      )}

      {loading ? (
        <div className="space-y-4">
          <div className="h-32 animate-pulse bg-neutral-200" />
          <div className="h-20 animate-pulse bg-neutral-200" />
          <div className="h-64 animate-pulse bg-neutral-200" />

          <p className="text-center text-sm text-neutral-500">
            Memuat laporan...
          </p>
        </div>
      ) : data ? (
        <>
          <ReportStats data={data} />

          <section className="space-y-5">
            <div className="flex flex-col gap-2 border-b border-neutral-300 pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500">
                  ANALYTICS / PRODUCTS
                </p>

                <h2 className="mt-2 text-xl font-black tracking-tight text-neutral-950">
                  Performa Produk
                </h2>

                <p className="mt-1 text-sm text-neutral-500">
                  Rincian klik Buy Now berdasarkan produk.
                </p>
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {data.products.length} Produk
              </p>
            </div>

            <ReportTable
              products={data.products}
              loading={false}
            />
          </section>

          <p className="border-t border-neutral-200 pt-4 text-center text-xs text-neutral-500">
            Data laporan berdasarkan periode {formatDate(data.from)} sampai{" "}
            {formatDate(data.to)}.
          </p>
        </>
      ) : !error ? (
        <p className="py-16 text-center text-sm text-neutral-500">
          Tidak ada data laporan.
        </p>
      ) : null}
    </main>
  );
}
