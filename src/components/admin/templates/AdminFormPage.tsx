
import type { ReactNode } from "react";
import AdminPageHeading from "../molecules/AdminPageHeading";

type AdminFormPageProps = {
  eyebrow: string;
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  children: ReactNode;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  loading?: boolean;
};

export default function AdminFormPage({
  eyebrow,
  title,
  description,
  backHref = "/admin",
  backLabel = "Kembali",
  children,
  onSubmit,
  loading = false,
}: AdminFormPageProps) {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <AdminPageHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <div className="mt-6">
        <a
          href={backHref}
          className="inline-flex min-h-10 items-center text-[10px] font-bold uppercase tracking-[0.15em] text-black/50 transition hover:text-black"
        >
          ← {backLabel}
        </a>
      </div>

      <form onSubmit={onSubmit} className="mt-5">
        <fieldset
          disabled={loading}
          className="min-w-0 space-y-6"
        >
          {children}
        </fieldset>
      </form>
    </div>
  );
}
