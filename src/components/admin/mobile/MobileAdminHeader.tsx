import Link from "next/link";

type MobileAdminHeaderProps = {
  role: string | null;
  loggingOut: boolean;
  onLogout: () => void;
};

export default function MobileAdminHeader({
  role,
  loggingOut,
  onLogout,
}: MobileAdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16.5 items-center justify-between border-b border-white/10 bg-[#111111]/95 px-4 text-white backdrop-blur-xl md:hidden">
      <Link href="/admin" className="block">
        <span className="block font-heading text-lg font-bold tracking-[0.25em]">
          NOTRAZ
        </span>

        <span className="text-[8px] uppercase tracking-[0.2em] text-white/40">
          Administration
        </span>
      </Link>

      <div className="flex items-center gap-2">
        <span className="rounded-full border border-white/15 bg-white/6 px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-white/65">
          {role || "Admin"}
        </span>

        <button
          type="button"
          onClick={onLogout}
          disabled={loggingOut}
          aria-label="Logout"
          className="flex h-9 items-center justify-center border border-white/15 bg-white px-3 text-[10px] font-bold text-black transition hover:bg-neutral-200 disabled:opacity-40"
        >
          {loggingOut ? "..." : "Keluar"}
        </button>
      </div>
    </header>
  );
}