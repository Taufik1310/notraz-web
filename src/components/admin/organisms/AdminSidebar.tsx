
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  label: string;
  href: string;
  ownerOnly?: boolean;
  number: string;
};

type AdminSidebarProps = {
  role: string | null;
  onLogout: () => void;
  loggingOut?: boolean;
};

const navigation: NavItem[] = [
  { label: "Overview", href: "/admin", number: "01" },
  { label: "Products", href: "/admin/products", number: "02" },
  { label: "Categories", href: "/admin/categories", number: "03" },
  { label: "Inventory", href: "/admin/inventory", number: "04" },
  { label: "Promotions", href: "/admin/promotions", number: "05" },
  { label: "Reports", href: "/admin/reports", number: "06", ownerOnly: true },
];

export default function AdminSidebar({
  role,
  onLogout,
  loggingOut = false,
}: AdminSidebarProps) {
  const pathname = usePathname();

  const items = navigation.filter(
    (item) => !item.ownerOnly || role === "owner"
  );

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-62.5 flex-col bg-black text-white lg:flex">
      {/* Brand */}
      <div className="border-b border-white/20 px-6 pb-7 pt-8">
        <Link href="/admin" className="block">
          <span className="block text-4xl font-black leading-none tracking-[-0.09em]">
            NOTRAZ<span className="text-white/40">.</span>
          </span>
          <span className="mt-3 block text-[9px] font-bold uppercase tracking-[0.28em] text-white/45">
            Administration Studio
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-8">
        <p className="mb-4 px-2 text-[9px] font-bold uppercase tracking-[0.24em] text-white/35">
          Workspace / Navigation
        </p>

        <nav className="space-y-1">
          {items.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "group flex min-h-12 items-center justify-between border-b border-white/10 px-2 py-3 transition-colors",
                  active
                    ? "bg-white text-black"
                    : "text-white/60 hover:bg-white/10 hover:text-white",
                ].join(" ")}
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.13em]">
                  {item.label}
                </span>

                <span
                  className={[
                    "text-[9px] tabular-nums",
                    active ? "text-black/45" : "text-white/30",
                  ].join(" ")}
                >
                  {item.number}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Account */}
      <div className="border-t border-white/20 p-5">
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/35">
          Signed In As
        </p>

        <p className="mt-2 text-xs font-bold uppercase tracking-widest">
          {role || "Administrator"}
        </p>

        <button
          type="button"
          onClick={onLogout}
          disabled={loggingOut}
          className="mt-5 flex w-full items-center justify-between border border-white/25 px-3 py-3 text-[9px] font-bold uppercase tracking-[0.17em] transition hover:bg-white hover:text-black disabled:opacity-40"
        >
          {loggingOut ? "Signing Out..." : "Sign Out"}
          <span aria-hidden="true">↗</span>
        </button>

        <p className="mt-5 text-[8px] uppercase tracking-[0.2em] text-white/25">
          NOTRAZ © {new Date().getFullYear()}
        </p>
      </div>
    </aside>
  );
}
