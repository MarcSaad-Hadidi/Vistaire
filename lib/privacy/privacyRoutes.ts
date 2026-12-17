const PRIVACY_UI_EXCLUDED_ROUTE_ROOTS = ["/admin", "/owner", "/todos"] as const;

function isUnderRoot(pathname: string, root: string): boolean {
  return pathname === root || pathname.startsWith(`${root}/`);
}

export function shouldShowPrivacyControls(pathname: string | null): boolean {
  if (!pathname) return false;

  return !PRIVACY_UI_EXCLUDED_ROUTE_ROOTS.some((root) => isUnderRoot(pathname, root));
}

/** Restaurant menus opened from a table QR: no site legal bar, consent notice in the menu's own style. */
export function isRestaurantMenuRoute(pathname: string | null): boolean {
  return pathname !== null && isUnderRoot(pathname, "/menu");
}
