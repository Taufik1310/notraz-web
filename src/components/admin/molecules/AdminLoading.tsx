
type AdminLoadingProps = {
  rows?: number;
};

export default function AdminLoading({
  rows = 4,
}: AdminLoadingProps) {
  return (
    <div className="space-y-3" aria-label="Memuat data">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="h-16 animate-pulse border border-black/6 bg-white"
        />
      ))}
    </div>
  );
}
