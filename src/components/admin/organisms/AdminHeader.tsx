
"use client";

import { usePathname } from "next/navigation";

type AdminHeaderProps = {
  role: string | null;
  onLogout: () => void;
  loggingOut?: boolean;
};

const pageNames: Record<string, string> = {
  "/admin": "Overview",
  "/admin/products": "Products",
  "/admin/categories": "Categories",
  "/admin/inventory": "Inventory",
  "/admin/promotions": "Promotions",
  "/admin/reports": "Reports",
};

export default function AdminHeader({
  role,
  onLogout,
  loggingOut = false,
}: AdminHeaderProps) {
  const pathname = usePathname();

  const page =
    pageNames[pathname] ||
    Object.entries(pageNames).find(
      ([path]) => path !== "/admin" && pathname.startsWith(`${path}/`)
    )?.[1] ||
    "Admin Studio";

  return (
    <header className="sticky top-0 z-30 border-b border-black/15 bg-[#f5f5f2]">
      <div className="flex min-h-16 items-center justify-between px-4 sm:px-7 lg:px-9">
        <div>
          <p className="text-[8px] font-bold uppercase tracking-[0.22em] text-black/40">
            NOTRAZ / Admin
          </p>
          <h1 className="mt-1 text-xs font-black uppercase tracking-[0.12em]">
            {page}
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden text-[9px] font-bold uppercase tracking-[0.15em] text-black/45 sm:block">
            {role || "Administrator"}
          </span>

          <button
            type="button"
            onClick={onLogout}
            disabled={loggingOut}
            className="border border-black/20 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.12em] transition hover:bg-black hover:text-white disabled:opacity-40 lg:hidden"
          >
            {loggingOut ? "..." : "Logout"}
          </button>
        </div>
      </div>
    </header>
  );
}
