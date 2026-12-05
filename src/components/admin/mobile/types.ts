export type MobileNavItem = {
  href: string;
  label: string;
  shortLabel: string;
  icon: string;
  ownerOnly?: boolean;
};

export function isActivePath(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";

  return pathname === href || pathname.startsWith(`${href}/`);
}