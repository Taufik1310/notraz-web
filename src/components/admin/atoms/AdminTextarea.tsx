
import type { TextareaHTMLAttributes } from "react";

type AdminTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function AdminTextarea({
  className = "",
  ...props
}: AdminTextareaProps) {
  return (
    <textarea
      {...props}
      className={[
        "w-full border border-black/20 bg-transparent",
        "px-3 py-3 text-sm text-black outline-none",
        "placeholder:text-black/35 focus:border-black",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      ].join(" ")}
    />
  );
}
