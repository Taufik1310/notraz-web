
import type { ReactNode } from "react";

type AdminFormActionsProps = {
  children: ReactNode;
  className?: string;
};

export default function AdminFormActions({
  children,
  className = "",
}: AdminFormActionsProps) {
  return (
    <div
      className={`flex flex-col-reverse gap-3 border-t border-black/10 pt-5 sm:flex-row sm:justify-end ${className}`}
    >
      {children}
    </div>
  );
}
