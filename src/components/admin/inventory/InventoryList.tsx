import {
  AdminEmptyState,
  AdminLoading,
} from "@/components/admin";
import InventoryRow from "./InventoryRow";
import type { InventoryRowData } from "./types";
import { getInventoryKey } from "./utils";

type Props = {
  rows: InventoryRowData[];
  loading: boolean;
  busyKey: string | null;
  onAdjust: (
    row: InventoryRowData,
    amount: number,
    direction: 1 | -1
  ) => Promise<void>;
};

export default function InventoryList({
  rows,
  loading,
  busyKey,
  onAdjust,
}: Props) {
  if (loading) {
    return <AdminLoading />;
  }

  if (rows.length === 0) {
    return (
      <AdminEmptyState
        title="Inventaris tidak ditemukan"
        description="Coba ubah kata kunci pencarian atau filter yang digunakan."
      />
    );
  }

  return (
    <div className="border-t border-neutral-300">
      {rows.map((row) => {
        const key = getInventoryKey(row);

        return (
          <InventoryRow
            key={key}
            row={row}
            busy={busyKey === key}
            onAdjust={onAdjust}
          />
        );
      })}
    </div>
  );
}