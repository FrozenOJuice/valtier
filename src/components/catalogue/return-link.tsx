"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { productPath } from "@/features/catalogue/routes";
const subscribe = (notify: () => void) => {
  window.addEventListener("popstate", notify);
  return () => window.removeEventListener("popstate", notify);
};
function useBrowseContext() {
  const search = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => "",
  );
  const params = new URLSearchParams(search);
  const origin = params.get("origin");
  return origin && /^[a-z0-9-]+$/.test(origin)
    ? new URLSearchParams({ browse: params.get("browse") ?? "", origin })
    : null;
}
export function WatchesReturn() {
  const context = useBrowseContext();
  const query = context?.get("browse");
  return (
    <Link
      scroll={false}
      href={
        "/timepieces" +
        (query ? "?" + query : "") +
        (context ? "#return-" + context.get("origin") : "")
      }
    >
      {query ? "Filtered watches" : "Watches"}
    </Link>
  );
}
export function FinishLink({
  id,
  current,
  name,
  children,
}: {
  id: string;
  current: boolean;
  name: string;
  children: React.ReactNode;
}) {
  const context = useBrowseContext();
  return (
    <Link
      href={productPath(id) + (context ? "?" + context : "")}
      scroll={false}
      aria-current={current ? "page" : undefined}
      aria-label={name}
    >
      {children}
    </Link>
  );
}
