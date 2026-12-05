
import type { ReactNode } from "react";

type AdminBadgeProps = {
  children: ReactNode;
  status?: "active" | "inactive" | "warning" | "danger" | "neutral";
};

const styles = {
  active: "border-black bg-black text-white",
  inactive: "border-black/20 bg-white text-black/50",
  warning: "border-amber-600/40 bg-amber-50 text-amber-800",
  danger: "border-red-600/40 bg-red-50 text-red-700",
  neutral: "border-black/20 bg-transparent text-black/60",
};

export default function AdminBadge({
  children,
  status = "neutral",
}: AdminBadgeProps) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-1 text-[9px] font-bold uppercase tracking-[0.13em] ${styles[status]}`}
    >
      {children}
    </span>
  );
}
