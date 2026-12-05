import { useState } from "react";
import { AdminBadge, AdminButton, AdminInput } from "@/components/admin";
import type { InventoryRowData } from "./types";

type Props = {
  row: InventoryRowData;
  busy: boolean;
  onAdjust: (row: InventoryRowData, amount: number, direction: 1 | -1) => Promise<void>;
};

export default function InventoryRow({ row, busy, onAdjust }: Props) {
  const [amount, setAmount] = useState("1");
  const [localError, setLocalError] = useState("");

  async function submit(direction: 1 | -1) {
    const quantity = Number(amount);

    if (!Number.isInteger(quantity) || quantity < 1) {
      setLocalError("Masukkan jumlah minimal 1.");
      return;
    }

    if (direction === -1 && quantity > row.stock) {
      setLocalError("Jumlah pengurangan melebihi stok.");
      return;
    }

    setLocalError("");
    await onAdjust(row, quantity, direction);
  }

  return (
    <article className="border-b border-neutral-200 py-5 last:border-b-0">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold text-neutral-950">{row.name}</h3>

            {row.low && row.stock > 0 && (
              <AdminBadge status="warning">Stok Rendah</AdminBadge>
            )}

            {row.stock <= 0 && (
              <AdminBadge status="danger">Habis</AdminBadge>
            )}
          </div>

          {row.label && (
            <p className="mt-1 text-sm text-neutral-500">{row.label}</p>
          )}

          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Stok tersedia
          </p>
          <p className="mt-1 text-3xl font-black tabular-nums text-neutral-950">
            {row.stock.toLocaleString("id-ID")}
            <span className="ml-2 text-xs font-medium text-neutral-500">
              UNIT
            </span>
          </p>
        </div>

        <div className="w-full sm:max-w-62.5">
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-600">
            Jumlah penyesuaian
          </label>

          <AdminInput
            type="number"
            min="1"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            disabled={busy}
          />

          {localError && (
            <p className="mt-2 text-xs text-red-600">{localError}</p>
          )}

          <div className="mt-3 grid grid-cols-2 gap-2">
            <AdminButton
              type="button"
              variant="secondary"
              disabled={busy}
              onClick={() => void submit(-1)}
            >
              − Kurangi
            </AdminButton>

            <AdminButton
              type="button"
              disabled={busy}
              onClick={() => void submit(1)}
            >
              + Tambah
            </AdminButton>
          </div>
        </div>
      </div>
    </article>
  );
}