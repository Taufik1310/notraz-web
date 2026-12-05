type Props = {
  search: string;
  onSearchChange: (value: string) => void;
};

export default function ProductFilters({
  search,
  onSearchChange,
}: Props) {
  return (
    <div className="flex flex-col gap-4 border-b border-black/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40">
          Catalog management
        </p>

        <h2 className="mt-1 text-base font-bold">
          Semua Produk
        </h2>
      </div>

      <div className="relative w-full sm:max-w-xs">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-black/40">
          ⌕
        </span>

        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Cari nama produk..."
          aria-label="Cari produk"
          className="h-11 w-full border border-black/15 bg-[#F7F7F5] pl-10 pr-4 text-sm outline-none transition placeholder:text-black/35 focus:border-black focus:bg-white"
        />
      </div>
    </div>
  );
}