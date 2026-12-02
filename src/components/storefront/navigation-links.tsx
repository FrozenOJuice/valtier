"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "./navigation";

export function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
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
