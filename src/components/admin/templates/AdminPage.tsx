
import type { ReactNode } from "react";

type AdminPageProps = {
  children: ReactNode;
  className?: string;
};

export default function AdminPage({
  children,
  className = "",
}: AdminPageProps) {
  return (
    <main
      className={[
        "mx-auto w-full max-w-7xl space-y-10 pb-16 text-black",
        className,
      ].join(" ")}
    >
      {children}
    </main>
  );
}
