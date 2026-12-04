"use client";
import { useSyncExternalStore } from "react";
function subscribe(fn: () => void) {
  window.addEventListener("hashchange", fn);
  window.addEventListener("popstate", fn);
  return () => {
    window.removeEventListener("hashchange", fn);
    window.removeEventListener("popstate", fn);
  };
}
export function usePageFragment() {
  return useSyncExternalStore(
    subscribe,
    () => location.hash.slice(1),
    () => "",
  );
}
export function replaceFragment(value: string) {
  history.replaceState(
    history.state,
    "",
    location.pathname + location.search + (value ? "#" + value : ""),
  );
  window.dispatchEvent(new Event("hashchange"));
}
