
type AdminSearchProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function AdminSearch({
  value,
  onChange,
  placeholder = "Cari data...",
}: AdminSearchProps) {
  return (
    <div className="relative w-full sm:max-w-sm">
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-black/35">
        ⌕
      </span>

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-11 w-full border border-black/15 bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-black/30 focus:border-black"
      />
    </div>
  );
}
