"use client";

import { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { adminFetch } from "@/lib/admin";

import {
  AdminSidebar,
  AdminHeader,
} from "@/components/admin";

import {
  MobileAdminHeader,
  MobileAdminMoreMenu,
  MobileAdminBottomNav,
  isActivePath,
  type MobileNavItem,
} from "@/components/admin/mobile";

const nav: MobileNavItem[] = [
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
        <MobileAdminHeader
          role={role}
          loggingOut={loggingOut}
          onLogout={() => void logout()}
        />

        {/* PAGE CONTENT */}
        <main className="mx-auto min-h-screen w-full max-w-[1600px] px-4 py-6 pb-28 sm:px-6 sm:py-8 md:px-8 md:py-9 md:pb-10 lg:px-10">
          {children}
        </main>
      </div>

      {/* MOBILE MORE MENU */}
      <MobileAdminMoreMenu
        open={moreOpen}
        pathname={pathname}
        role={role}
        items={moreNav}
        onClose={() => setMoreOpen(false)}
      />

      {/* MOBILE BOTTOM NAVIGATION */}
      <MobileAdminBottomNav
        pathname={pathname}
        items={primaryNav}
        moreOpen={moreOpen}
        isMoreActive={isMoreActive}
        onToggleMore={() => setMoreOpen((open) => !open)}
        onNavigate={() => setMoreOpen(false)}
      />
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