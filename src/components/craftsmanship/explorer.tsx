"use client";
import { usePageFragment, replaceFragment } from "@/features/storefront/fragment";
import Link from "next/link";
import type { CraftStudy } from "@/data/craftsmanship";
import { AssetImage } from "@/components/storefront/media-image";
import type { CSSProperties } from "react";

export function CraftExplorer({
  studies,
  readings,
}: {
  studies: CraftStudy[];
  readings: Record<string, { title: string; href: string }>;
}) {
  const [topic, position] = usePageFragment().split("/");
  const scene = Math.max(
    0,
    studies.findIndex((s) => s.topic.toLowerCase() === topic),
  );
  const study = studies[scene]!;
  const detail = position === "2" ? 1 : 0;
  const point = study.points[detail]!;
  const shortEdge = Math.min(study.image.width, study.image.height);
  const reading = readings[study.topic];
  return (
    <div className="bench">
      <div className="bench-index" role="group" aria-label="Construction studies">
        {studies.map((s, i) => (
          <button
            key={s.topic}
            type="button"
            aria-pressed={scene === i}
            onClick={() => {
              replaceFragment(s.topic.toLowerCase());
            }}
          >
            {s.topic}
          </button>
        ))}
      </div>
      <div className="bench-plate">
        <div className="bench-aperture">
          <div
            key={study.topic}
            className="bench-optic"
            style={
              {
                transformOrigin: point.x + "% " + point.y + "%",
                "--bench-scale": shortEdge >= 1000 ? 1.4 : 1.18,
              } as CSSProperties
            }
          >
            <AssetImage
              asset={{ ...study.image, focalPoint: { x: point.x / 100, y: point.y / 100 } }}
              loading="eager"
              sizes="(max-width:42rem) 94vw, (max-width:70rem) 65vw, 760px"
              quality={85}
            />
          </div>
        </div>
        <p className="bench-register">{study.subject}</p>
      </div>
      <section className="bench-notes" aria-label="Study notes">
        <h2>{study.title}</h2>
        <div className="detail-picker" role="group" aria-label="Photographic details">
          {study.points.map((p, i) => (
            <button
              key={p.label}
              type="button"
              aria-pressed={detail === i}
              onClick={() => replaceFragment(study.topic.toLowerCase() + "/" + (i + 1))}
            >
              {p.label}
            </button>
          ))}
        </div>
        <p className="bench-description" aria-live="polite">
          {point.text}
        </p>
        {reading && (
          <Link className="ed-link editorial-action" href={reading.href}>
            Journal · {reading.title}
          </Link>
        )}
      </section>
    </div>
  );
}
