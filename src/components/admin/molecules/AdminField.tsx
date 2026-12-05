
import type { ReactNode } from "react";

type AdminFieldProps = {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
};

export default function AdminField({
  label,
  htmlFor,
  hint,
  error,
  required,
  children,
}: AdminFieldProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={htmlFor}
        className="block text-[10px] font-bold uppercase tracking-[0.16em] text-black/65"
      >
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>

      {children}

      {error ? (
        <p className="text-xs text-red-600">{error}</p>
      ) : hint ? (
        <p className="text-xs text-black/40">{hint}</p>
      ) : null}
    </div>
  );
}
