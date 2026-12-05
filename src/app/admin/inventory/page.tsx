"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { adminFetch } from "@/lib/admin";
import {
  AdminButton,
  AdminError,
  AdminPageHeading,
} from "@/components/admin";

import {
  InventoryStats,
  InventoryFilters,
  InventoryList,
  filterInventory,
  getInventoryError,
  getInventoryKey,
} from "@/components/admin/inventory";

import type {
  InventoryRowData,
  StockFilter,
} from "@/components/admin/inventory";

export default function InventoryPage() {
  const [rows, setRows] = useState<InventoryRowData[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<StockFilter>("all");
  const [loading, setLoading] = useState(true);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await adminFetch<InventoryRowData[]>("/inventory");
      setRows(result);
    } catch (err) {
      setError(getInventoryError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    adminFetch<InventoryRowData[]>("/inventory")
      .then((result) => {
        if (!cancelled) {
          setRows(result);
          setError("");
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(getInventoryError(err));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredRows = useMemo(
    () => filterInventory(rows, search, filter),
    [rows, search, filter]
  );

  async function adjustStock(
    row: InventoryRowData,
    amount: number,
    direction: 1 | -1
  ) {
    const change = amount * direction;
    const key = getInventoryKey(row);

    const action = direction === 1 ? "menambahkan" : "mengurangi";

    if (
      !window.confirm(
        `Yakin ingin ${action} stok "${row.name}" sebanyak ${amount} unit?`
      )
    ) {
      return;
    }

    setBusyKey(key);
    setError("");

    try {
      await adminFetch("/inventory/adjust", {
        method: "POST",
        body: JSON.stringify({
          product_id: row.product_id,
          variant_id: row.variant_id,
          change,
          note: "Penyesuaian manual",
        }),
      });

      await load();
    } catch (err) {
      setError(getInventoryError(err));
    } finally {
      setBusyKey(null);
    }
  }

  return (
    <main className="space-y-8 pb-10">
      <AdminPageHeading
        eyebrow="OPERATIONS / INVENTORY"
        title="Inventory"
        description="Pantau ketersediaan produk dan lakukan penyesuaian stok."
      />

      <InventoryStats rows={rows} />

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            INVENTORY MANAGEMENT
          </p>

          <AdminButton
            type="button"
            variant="secondary"
            onClick={() => void load()}
            disabled={loading}
          >
            {loading ? "Memuat..." : "↻ Refresh"}
          </AdminButton>
        </div>

        {error && (
          <AdminError
            message={error}
            onRetry={() => void load()}
          />
        )}

        <InventoryFilters
          search={search}
          filter={filter}
          onSearchChange={setSearch}
          onFilterChange={setFilter}
        />

        <InventoryList
          rows={filteredRows}
          loading={loading}
          busyKey={busyKey}
          onAdjust={adjustStock}
        />

        {!loading && filteredRows.length > 0 && (
          <p className="border-t border-neutral-200 pt-4 text-xs text-neutral-500">
            Menampilkan {filteredRows.length} dari {rows.length} item inventaris.
          </p>
        )}
      </div>
    </main>
  );
}