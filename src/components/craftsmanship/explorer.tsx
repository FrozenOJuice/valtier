"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { CraftStudy } from "@/data/craftsmanship";
import { imageProps } from "@/components/storefront/media-image";

export function CraftExplorer({
  studies,
  readings,
  lead = false,
}: {
  studies: CraftStudy[];
  lead?: boolean;
  readings?: Record<string, { title: string; href: string }>;
}) {
  const [scene, setScene] = useState(0);
  const [annotation, setAnnotation] = useState(0);
  const study = studies[scene]!;
  const reading = readings?.[study.topic];
  const point = study.points[annotation]!;
  return (
    <div className="craft-explorer">
      <div className="study-index" role="group" aria-label="Construction studies">
        {studies.map((s, i) => (
          <button
            key={s.topic}
            aria-pressed={scene === i}
            onClick={() => {
              setScene(i);
              setAnnotation(0);
            }}
          >
            {s.topic}
          </button>
        ))}
      </div>
      <div className="explorer-body">
        <div className="annotation-mat">
          <div
            className="annotation-image"
            key={study.topic}
            style={
              {
                "--photo-ratio": study.image.width / study.image.height,
              } as React.CSSProperties
            }
          >
            <Image
              {...imageProps(study.image, "(max-width:42rem) 90vw, 530px")}
              loading={lead ? "eager" : "lazy"}
              fetchPriority={lead ? "high" : undefined}
              alt={study.image.alt}
            />
            {study.points.map((p, i) => (
              <button
                type="button"
                key={p.label}
                className="photo-point"
                aria-label={`${i + 1}. Inspect ${p.label.toLowerCase()}`}
                aria-pressed={annotation === i}
                style={{ left: p.x + "%", top: p.y + "%" }}
                onClick={() => setAnnotation(i)}
              >
                <span>{i + 1}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="annotation-copy">
          <p className="shop-kicker">{study.subject}</p>
          <h3>{study.title}</h3>
          <div className="annotation-notes" role="group" aria-label="Photograph annotations">
            {study.points.map((p, i) => (
              <button
                key={p.label}
                aria-pressed={annotation === i}
                onClick={() => setAnnotation(i)}
              >
                <span aria-hidden="true">{i + 1}</span>
                {p.label}
              </button>
            ))}
          </div>
          <p className="annotation-detail" aria-live="polite">
            {point.text}
          </p>
          {reading && (
            <Link className="ed-link study-reading" href={reading.href}>
              Journal · {reading.title} <span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
