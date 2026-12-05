
import type { InputHTMLAttributes } from "react";

type AdminInputProps = InputHTMLAttributes<HTMLInputElement>;

export default function AdminInput({
  className = "",
  ...props
}: AdminInputProps) {
  return (
    <input
      {...props}
      className={[
        "w-full min-h-11 border border-black/20 bg-transparent",
        "px-3 py-3 text-sm text-black outline-none",
        "placeholder:text-black/35 focus:border-black",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      ].join(" ")}
    />
  );
}
