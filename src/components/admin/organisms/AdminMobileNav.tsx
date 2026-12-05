
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type AdminMobileNavProps = {
  role: string | null;
};

const items = [
  { label: "Home", href: "/admin", number: "01" },
  { label: "Products", href: "/admin/products", number: "02" },
  { label: "Stock", href: "/admin/inventory", number: "03" },
  { label: "Categories", href: "/admin/categories", number: "04" },
];

export default function AdminMobileNav({ role }: AdminMobileNavProps) {
  const pathname = usePathname();

  const visibleItems = [
    ...items,
    ...(role === "owner"
      ? [{ label: "Reports", href: "/admin/reports", number: "05" }]
      : []),
  ];

  return (
    <nav
      aria-label="Admin mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black bg-[#f5f5f2] pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${visibleItems.length}, minmax(0, 1fr))`,
        }}
      >
        {visibleItems.map((item) => {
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
                "flex min-h-15.5 flex-col items-center justify-center gap-1 border-r border-black/10 px-1",
                active ? "bg-black text-white" : "text-black/50",
              ].join(" ")}
            >
              <span className="text-[8px] font-bold tabular-nums">
                {item.number}
              </span>
              <span className="text-[8px] font-bold uppercase tracking-[0.08em]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
