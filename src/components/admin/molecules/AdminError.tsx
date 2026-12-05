
type AdminErrorProps = {
  message: string;
  onRetry?: () => void;
};

export default function AdminError({
  message,
  onRetry,
}: AdminErrorProps) {
  return (
    <div
      role="alert"
      className="border-l-2 border-red-600 bg-red-50 px-5 py-4"
    >
      <p className="text-[10px] font-bold uppercase tracking-widest text-red-700">
        Terjadi kesalahan
      </p>

      <p className="mt-2 text-sm text-red-800">{message}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 text-xs font-bold uppercase tracking-wider underline underline-offset-4"
        >
          Coba lagi
        </button>
      )}
    </div>
  );
}
