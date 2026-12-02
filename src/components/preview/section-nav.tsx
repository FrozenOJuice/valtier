"use client";
import { useEffect, useState } from "react";
const sections = ["Foundations", "Typography", "Components", "Collection"] as const;
export function SectionNav() {
  const [active, setActive] = useState("foundations");
  useEffect(() => {
    const entries = sections.map((name) => document.getElementById(name.toLowerCase()));
    const update = () => {
      const last = entries
        .filter((entry) => entry && entry.getBoundingClientRect().top <= 96)
        .at(-1);
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? "collection" : (last?.id ?? "foundations"));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <nav className="section-nav" aria-label="Design system sections">
      <div className="frame nav-inner">
        {sections.map((name) => {
          const id = name.toLowerCase();
          return (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              <span aria-hidden="true" className={`nav-icon icon-${id}`}>
                {id === "typography" ? "Aa" : null}
              </span>
              {name}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
