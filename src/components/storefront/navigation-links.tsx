"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "./navigation";

export function NavigationLinks({
  onNavigate,
  routeUnavailable = false,
}: {
  onNavigate?: () => void;
  routeUnavailable?: boolean;
}) {
  const pathname = usePathname();
  const path = routeUnavailable ? "" : pathname;
  return navigation.map(({ href, label }) => {
    const withinSection =
      path.startsWith(href + "/") ||
      (href === "/timepieces" && path.startsWith("/collections/"));
    return (
      <Link
        prefetch={false}
        key={href}
        href={href}
        onClick={onNavigate}
        aria-current={path === href ? "page" : withinSection ? "location" : undefined}
      >
        {label}
      </Link>
    );
  });
}

export function MobileLocation() {
  const path = usePathname();
  const section =
    (path.startsWith("/collections/") ? "Watches" : undefined) ??
    navigation.find((item) => path === item.href || path.startsWith(item.href + "/"))?.label ??
    {
      "/": "Home",
      "/wishlist": "Wishlist",
      "/bag": "Shopping bag",
      "/checkout": "Guest checkout",
      "/checkout/confirmation": "Order confirmation",
    }[path];
  return section ? <p className="mobile-location">{section}</p> : null;
}
