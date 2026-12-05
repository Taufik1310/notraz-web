
import type { ButtonHTMLAttributes, ReactNode } from "react";

type AdminButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  loading?: boolean;
  children: ReactNode;
};

const variants = {
  primary: "bg-black text-white border-black hover:bg-black/80",
  secondary: "bg-white text-black border-black/25 hover:bg-black/5",
  danger: "bg-white text-red-600 border-red-300 hover:bg-red-50",
  ghost: "bg-transparent text-black border-transparent hover:bg-black/5",
};

export default function AdminButton({
  variant = "primary",
  loading = false,
  disabled,
  children,
  className = "",
  type = "button",
  ...props
}: AdminButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={[
        "inline-flex min-h-11 items-center justify-center gap-2",
        "border px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em]",
        "transition-colors disabled:cursor-not-allowed disabled:opacity-40",
        variants[variant],
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? "Processing..." : children}
    </button>
  );
}
