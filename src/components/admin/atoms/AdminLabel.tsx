
import type { LabelHTMLAttributes } from "react";

type AdminLabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export default function AdminLabel({
  className = "",
  ...props
}: AdminLabelProps) {
  return (
    <label
      {...props}
      className={[
        "mb-2 block text-[10px] font-bold uppercase tracking-[0.18em]",
        "text-black",
        className,
      ].join(" ")}
    />
  );
}
