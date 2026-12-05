import Link from "next/link";
import type { MobileNavItem } from "./types";
import { isActivePath } from "./types";

type MobileAdminBottomNavProps = {
  pathname: string;
  items: MobileNavItem[];
  moreOpen: boolean;
  isMoreActive: boolean;
  onToggleMore: () => void;
  onNavigate: () => void;
};

export default function MobileAdminBottomNav({
  pathname,
  items,
  moreOpen,
  isMoreActive,
  onToggleMore,
  onNavigate,
}: MobileAdminBottomNavProps) {
  return (
    <nav
      aria-label="Navigasi Admin"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#111111]/95 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur-xl md:hidden"
    >
      <div className="mx-auto grid h-17 max-w-xl grid-cols-4">
        {items.map((item) => {
          const active = isActivePath(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 transition ${
                active
                  ? "font-bold text-white"
                  : "text-white/40 hover:text-white/75"
              }`}
            >
              <span className="text-lg leading-none">{item.icon}</span>

              <span className="text-[10px]">{item.shortLabel}</span>

              {active && (
                <span className="absolute top-0 h-0.5 w-7 bg-white" />
              )}
            </Link>
          );
        })}

        <button
          type="button"
          onClick={onToggleMore}
          aria-expanded={moreOpen}
          className={`relative flex flex-col items-center justify-center gap-1 transition ${
            moreOpen || isMoreActive
              ? "font-bold text-white"
              : "text-white/40 hover:text-white/75"
          }`}
        >
          <span className="text-lg leading-none">···</span>

          <span className="text-[10px]">Lainnya</span>

          {(moreOpen || isMoreActive) && (
            <span className="absolute top-0 h-0.5 w-7 bg-white" />
          )}
        </button>
      </div>
    </nav>
  );
}