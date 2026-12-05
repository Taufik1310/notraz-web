
import type { ReactNode } from "react";

export type AdminColumn<T> = {
  key: string;
  label: string;
  render: (item: T) => ReactNode;
  className?: string;
  headerClassName?: string;
};

type AdminDataTableProps<T> = {
  columns: AdminColumn<T>[];
  data: T[];
  getRowKey: (item: T) => string | number;
  emptyMessage?: string;
};

export default function AdminDataTable<T>({
  columns,
  data,
  getRowKey,
  emptyMessage = "Belum ada data.",
}: AdminDataTableProps<T>) {
  if (data.length === 0) {
    return (
      <div className="border border-dashed border-black/20 bg-white px-5 py-16 text-center">
        <p className="text-sm font-bold uppercase tracking-wider">
          No Data Found
        </p>
        <p className="mt-2 text-xs text-black/40">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden border border-black/10 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-162.5 border-collapse text-left">
          <thead>
            <tr className="border-b border-black/10 bg-[#F7F7F5]">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-5 py-4 text-[9px] font-bold uppercase tracking-[0.16em] text-black/45 ${column.headerClassName ?? ""}`}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr
                key={getRowKey(item)}
                className="border-b border-black/[0.07] last:border-0 transition-colors hover:bg-[#F7F7F5]/70"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-5 py-4 text-sm ${column.className ?? ""}`}
                  >
                    {column.render(item)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
