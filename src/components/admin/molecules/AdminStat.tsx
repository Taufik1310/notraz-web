
type AdminStatProps = {
  label: string;
  value: string | number;
  detail?: string;
};

export default function AdminStat({ label, value, detail }: AdminStatProps) {
  return (
    <div className="min-w-0 border-b border-black/15 py-4 first:border-r first:pr-4 sm:border-b-0 sm:border-r sm:pr-5">
      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/45">
        {label}
      </p>
      <p className="mt-2 text-4xl font-black leading-none tracking-[-0.06em]">
        {value}
      </p>
      {detail && (
        <p className="mt-2 text-[10px] text-black/45">{detail}</p>
      )}
    </div>
  );
}
