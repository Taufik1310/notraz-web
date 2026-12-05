
type AdminPageHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  section?: string;
  action?: React.ReactNode;
};

export default function AdminPageHeading({
  eyebrow,
  title,
  description,
  section,
  action,
}: AdminPageHeadingProps) {
  return (
    <header className="border-b border-black pb-6">
      <div className="mb-8 flex items-center justify-between gap-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.25em]">
          NOTRAZ / ADMIN STUDIO
        </span>
        {section && (
          <span className="text-[10px] uppercase tracking-[0.2em] text-black/40">
            SECTION / {section}
          </span>
        )}
      </div>

      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-black/45">
            {eyebrow}
          </p>
          <h1 className="text-5xl font-black uppercase leading-[0.85] tracking-[-0.07em] sm:text-7xl">
            {title}<span className="text-black/30">.</span>
          </h1>
          {description && (
            <p className="mt-4 max-w-lg text-xs leading-relaxed text-black/55">
              {description}
            </p>
          )}
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}
