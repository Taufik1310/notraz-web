
"use client";

import Link from "next/link";
import {
  Suspense,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { adminFetch } from "@/lib/admin";
import {
  AdminSidebar,
  AdminHeader,
} from "@/components/admin";

const nav = [
  { href: "/admin", label: "Overview", shortLabel: "Home", icon: "◫" },
  { href: "/admin/products", label: "Products", shortLabel: "Produk", icon: "◇" },
  { href: "/admin/categories", label: "Categories", shortLabel: "Kategori", icon: "▦" },
  { href: "/admin/inventory", label: "Inventory", shortLabel: "Stok", icon: "▤" },
  { href: "/admin/promotions", label: "Promotions", shortLabel: "Promosi", icon: "✳" },
  {
    href: "/admin/reports",
    label: "Reports",
    shortLabel: "Laporan",
    icon: "▥",
    ownerOnly: true,
  },
];

function subscribeAuth(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("notraz-auth-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("notraz-auth-change", callback);
  };
}

function getAuthSnapshot() {
  return Boolean(localStorage.getItem("notraz_token"));
}

function getServerAuthSnapshot(): null {
  return null;
}

function isActivePath(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isLogin = pathname === "/admin/login";

  const authenticated = useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    getServerAuthSnapshot
  );

  const [moreOpen, setMoreOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    if (!isLogin && authenticated === false) {
      router.replace("/admin/login");
    }
  }, [isLogin, authenticated, router]);

  if (isLogin) return <>{children}</>;

  if (authenticated !== true) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F7F5]">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-black/10 border-t-[#171717]" />
          <p className="mt-4 text-xs text-black/40">
            Memeriksa autentikasi...
          </p>
        </div>
      </div>
    );
  }

  const role = localStorage.getItem("notraz_role");

  const visibleNav = nav.filter(
    (item) => !item.ownerOnly || role === "owner"
  );

  const primaryNav = visibleNav.filter((item) =>
    ["/admin", "/admin/products", "/admin/inventory"].includes(item.href)
  );

  const moreNav = visibleNav.filter(
    (item) =>
      !["/admin", "/admin/products", "/admin/inventory"].includes(item.href)
  );

  const isMoreActive = moreNav.some((item) =>
    isActivePath(pathname, item.href)
  );

  async function logout() {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await adminFetch<void>("/logout", { method: "POST" });
    } catch {
      // Tetap hapus sesi lokal jika API tidak tersedia.
    } finally {
      localStorage.removeItem("notraz_token");
      localStorage.removeItem("notraz_role");

      window.dispatchEvent(new Event("notraz-auth-change"));
      router.replace("/admin/login");
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#171717] md:flex">
      {/* DESKTOP SIDEBAR */}
      <AdminSidebar
        role={role}
        onLogout={logout}
        loggingOut={loggingOut}
      />

      {/* MAIN AREA */}
      <div className="min-w-0 flex-1 md:ml-62.5">
        {/* DESKTOP HEADER */}
        <div className="hidden md:block">
          <AdminHeader
            role={role}
            onLogout={logout}
            loggingOut={loggingOut}
          />
        </div>

        {/* MOBILE HEADER */}
        <header className="sticky top-0 z-30 flex h-16.5 items-center justify-between border-b border-black/[0.07] bg-[#F7F7F5]/95 px-4 backdrop-blur-xl md:hidden">
          <Link href="/admin" className="block">
            <span className="block font-heading text-lg font-bold tracking-[0.25em]">
              NOTRAZ
            </span>
            <span className="text-[8px] uppercase tracking-[0.2em] text-black/35">
              Administration
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-black/10 bg-white px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-black/55">
              {role || "Admin"}
            </span>

            <button
              type="button"
              onClick={() => void logout()}
              disabled={loggingOut}
              aria-label="Logout"
              className="flex h-9 items-center justify-center rounded-full bg-[#171717] px-3 text-[10px] font-semibold text-white disabled:opacity-40"
            >
              {loggingOut ? "..." : "Keluar"}
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="mx-auto min-h-screen w-full max-w-[1600px] px-4 py-6 pb-28 sm:px-6 sm:py-8 md:px-8 md:py-9 md:pb-10 lg:px-10">
          {children}
        </main>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {moreOpen && (
        <>
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setMoreOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] md:hidden"
          />

          <div className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-3 right-3 z-50 rounded-2xl border border-black/[0.07] bg-white p-4 shadow-2xl md:hidden">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-black/35">
                  NOTRAZ workspace
                </p>
                <h3 className="mt-1 text-sm font-semibold">
                  Menu lainnya
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="Tutup"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F3F1] text-sm"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {moreNav.map((item) => {
                const active = isActivePath(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-14 items-center gap-3 rounded-xl px-3 text-xs font-medium transition ${
                      active
                        ? "bg-[#171717] text-white"
                        : "bg-[#F7F7F5] text-[#171717] hover:bg-black/[0.07]"
                    }`}
                  >
                    <span className="text-base">{item.icon}</span>
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="mt-4 border-t border-black/[0.07] pt-3">
              <p className="text-[10px] text-black/40">
                Login sebagai{" "}
                <span className="font-semibold capitalize text-black/70">
                  {role || "Admin"}
                </span>
              </p>
            </div>
          </div>
        </>
      )}

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav
        aria-label="Navigasi Admin"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-black/[0.07] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
      >
        <div className="mx-auto grid h-17 max-w-xl grid-cols-4">
          {primaryNav.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 transition ${
                  active ? "font-bold text-[#171717]" : "text-black/40"
                }`}
              >
                <span className="text-lg leading-none">{item.icon}</span>
                <span className="text-[10px]">{item.shortLabel}</span>

                {active && (
                  <span className="absolute top-0 h-0.5 w-7 rounded-full bg-[#171717]" />
                )}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen((open) => !open)}
            aria-expanded={moreOpen}
            className={`relative flex flex-col items-center justify-center gap-1 transition ${
              moreOpen || isMoreActive
                ? "font-bold text-[#171717]"
                : "text-black/40"
            }`}
          >
            <span className="text-lg leading-none">···</span>
            <span className="text-[10px]">Lainnya</span>

            {(moreOpen || isMoreActive) && (
              <span className="absolute top-0 h-0.5 w-7 rounded-full bg-[#171717]" />
            )}
          </button>
        </div>
      </nav>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F7F5]" />}>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  );
}
