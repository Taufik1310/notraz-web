
import type { ReactNode } from "react";

type AdminFormSectionProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export default function AdminFormSection({
  title,
  description,
  children,
}: AdminFormSectionProps) {
  return (
    <section className="border border-black/10 bg-white">
      <div className="border-b border-black/10 px-5 py-5 sm:px-7">
        <h2 className="text-xs font-bold uppercase tracking-[0.15em]">
          {title}
        </h2>

        {description && (
          <p className="mt-2 text-xs leading-5 text-black/45">
            {description}
          </p>
        )}
      </div>

      <div className="space-y-5 px-5 py-6 sm:px-7 sm:py-7">
        {children}
      </div>
    </section>
  );
}
