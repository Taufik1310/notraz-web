import Link from "next/link";
import type { MobileNavItem } from "./types";
import { isActivePath } from "./types";

type MobileAdminMoreMenuProps = {
  open: boolean;
  pathname: string;
  role: string | null;
  items: MobileNavItem[];
  onClose: () => void;
};

export default function MobileAdminMoreMenu({
  open,
  pathname,
  role,
  items,
  onClose,
}: MobileAdminMoreMenuProps) {
  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Tutup menu"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] md:hidden"
      />

      <div className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-3 right-3 z-50 border border-white/10 bg-[#171717] p-4 text-white shadow-2xl md:hidden">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/35">
              NOTRAZ WORKSPACE
            </p>

            <h3 className="mt-1 text-sm font-semibold">
              Menu lainnya
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="flex h-8 w-8 items-center justify-center border border-white/10 bg-white/6 text-lg text-white/70 transition hover:bg-white/10"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {items.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-14 items-center gap-3 border px-3 text-xs font-medium transition ${
                  active
                    ? "border-white bg-white text-black"
                    : "border-white/10 bg-white/4 text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="mt-4 border-t border-white/10 pt-3">
          <p className="text-[10px] text-white/40">
            Login sebagai{" "}
            <span className="font-semibold capitalize text-white/75">
              {role || "Admin"}
            </span>
          </p>
        </div>
      </div>
    </>
  );
}