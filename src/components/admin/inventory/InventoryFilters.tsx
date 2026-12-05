import {
  AdminSearch,
  AdminSectionHeading,
} from "@/components/admin";
import type { StockFilter } from "./types";

type Props = {
  search: string;
  filter: StockFilter;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: StockFilter) => void;
};

const filters: { label: string; value: StockFilter }[] = [
  { label: "Semua", value: "all" },
  { label: "Stok Rendah", value: "low" },
  { label: "Stok Habis", value: "empty" },
];

export default function InventoryFilters({
  search,
  filter,
  onSearchChange,
  onFilterChange,
}: Props) {
  return (
    <section className="space-y-4">
      <AdminSectionHeading
        title="Daftar Inventaris"
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <AdminSearch
            value={search}
            onChange={onSearchChange}
            placeholder="Cari produk atau varian..."
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((item) => {
            const active = filter === item.value;

            return (
              <button
                key={item.value}
                type="button"
                onClick={() => onFilterChange(item.value)}
                className={`min-h-10 border px-4 text-xs font-bold uppercase tracking-wider transition ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-neutral-300 bg-white text-neutral-600 hover:border-black hover:text-black"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}