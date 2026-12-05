"use client";

import { useEffect, useMemo, useState } from "react";
import { adminFetch } from "@/lib/admin";

import {
  AdminButton,
  AdminError,
  AdminPageHeading,
} from "@/components/admin";

import {
  DashboardStats,
  DashboardClickChart,
  DashboardTopProducts,
  DashboardStockAlerts,
} from "@/components/admin/dashboard";

import type {
  DashboardData,
  DashboardStat,
} from "@/components/admin/dashboard";

function DashboardLoading() {
  return (
    <div className="space-y-6">
      {/* STATISTICS */}
      <section className="space-y-4">
        <div className="h-4 w-32 animate-pulse bg-neutral-100" />

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse border border-neutral-200 bg-neutral-100"
            />
          ))}
        </div>
      </section>

      {/* CHART */}
      <div className="h-72 animate-pulse border border-neutral-200 bg-neutral-100" />

      {/* LOWER CONTENT */}
      <div className="grid gap-4 xl:grid-cols-2">
        <div className="h-64 animate-pulse border border-neutral-200 bg-neutral-100" />

        <div className="h-64 animate-pulse border border-neutral-200 bg-neutral-100" />
      </div>
    </div>
  );
}

export default function Overview() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // INITIAL FETCH
  useEffect(() => {
    let cancelled = false;

    async function fetchDashboard() {
      try {
        const result = await adminFetch<DashboardData>("/dashboard");

        if (!cancelled) {
          setData(result);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal memuat dashboard."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  // MANUAL REFRESH
  async function refreshDashboard() {
    setRefreshing(true);
    setError("");

    try {
      const result = await adminFetch<DashboardData>("/dashboard");

      setData(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal memperbarui dashboard."
      );
    } finally {
      setRefreshing(false);
    }
  }

  // STATISTICS
  const stats: DashboardStat[] = useMemo(() => {
    if (!data) return [];

    return [
      {
        label: "Produk aktif",
        value: data.active_products,
        note: "Produk yang ditampilkan",
      },
      {
        label: "Kategori",
        value: data.categories,
        note: "Total kategori toko",
      },
      {
        label: "Total stok",
        value: data.total_stock,
        note: "Unit tersedia",
      },
      {
        label: "Buy Now",
        value: data.clicks_30d,
        note: "Klik dalam 30 hari",
      },
    ];
  }, [data]);

  return (
    <main className="space-y-8 pb-10">
      {/* PAGE HEADING */}
      <AdminPageHeading
        eyebrow="OVERVIEW / MANAGEMENT"
        title="Dashboard"
        description="Pantau performa toko, aktivitas produk, dan kondisi inventori."
      />

      {/* STATISTICS */}
      {data && <DashboardStats stats={stats} />}

      {/* PERFORMANCE */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            STORE PERFORMANCE
          </p>

          <AdminButton
            type="button"
            variant="secondary"
            onClick={() => void refreshDashboard()}
            disabled={loading || refreshing}
          >
            {refreshing ? "Memperbarui..." : "↻ Refresh"}
          </AdminButton>
        </div>

        {/* ERROR */}
        {error && (
          <AdminError
            message={error}
            onRetry={() => void refreshDashboard()}
          />
        )}

        {/* LOADING */}
        {loading && !data ? (
          <DashboardLoading />
        ) : data ? (
          <div className="space-y-6">
            {/* CLICK CHART */}
            <DashboardClickChart
              clicks={data.clicks_per_day ?? []}
            />

            {/* LOWER PANELS */}
            <div className="grid gap-4 xl:grid-cols-2">
              <DashboardTopProducts
                products={data.top_products ?? []}
              />

              <DashboardStockAlerts
                products={data.needs_attention ?? []}
              />
            </div>
          </div>
        ) : (
          !error && (
            <div className="border border-neutral-200 bg-white p-8 text-center">
              <p className="text-sm text-neutral-500">
                Data dashboard belum tersedia.
              </p>
            </div>
          )
        )}
      </section>
    </main>
  );
}