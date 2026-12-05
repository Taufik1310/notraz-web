
import type { ReactNode } from "react";

type AdminEmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export default function AdminEmptyState({
  title,
  description,
  action,
}: AdminEmptyStateProps) {
  return (
    <div className="flex min-h-60 flex-col items-center justify-center border border-dashed border-black/20 bg-white px-5 py-12 text-center">
      <span className="mb-5 text-3xl text-black/20">—</span>

      <h3 className="text-sm font-bold uppercase tracking-wider">
        {title}
      </h3>

      <p className="mt-2 max-w-sm text-xs leading-6 text-black/45">
        {description}
      </p>

      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
