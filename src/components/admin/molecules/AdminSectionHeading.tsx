
type AdminSectionHeadingProps = {
  eyebrow?: string;
  title: string;
  action?: React.ReactNode;
};

export default function AdminSectionHeading({
  eyebrow,
  title,
  action,
}: AdminSectionHeadingProps) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 border-b border-black pb-3">
      <div>
        {eyebrow && (
          <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-black/45">
            {eyebrow}
          </p>
        )}
        <h2 className="text-xl font-black uppercase tracking-[-0.04em]">
          {title}
        </h2>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
