import "./preview.css";
import { notFound } from "next/navigation";
import { showDesignSystem } from "@/lib/deployment";
import type { Metadata } from "next";
import { BrandHeader } from "@/components/preview/brand-header";
import { CollectionDemo } from "@/components/preview/collection-demo";
import { ComponentsDemo } from "@/components/preview/components-demo";
import { Palette } from "@/components/preview/palette";
import { SectionNav } from "@/components/preview/section-nav";

export const metadata: Metadata = {
  title: "Design System — Valtier",
  description:
    "Valtier’s internal reference for brand foundations, interface components, and the Contour collection.",
  robots: { index: false, follow: false },
};

function SectionTitle({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-title">
      <div className="eyebrow chapter-label">{label}</div>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
export default function DesignSystem() {
  if (!showDesignSystem) notFound();
  return (
    <>
      <a href="#foundations" className="skip-link">
        Skip to foundations
      </a>
      <BrandHeader />
      <SectionNav />
      <main className="frame">
        <section id="foundations" className="chapter">
          <SectionTitle label="Foundations" title="Colour palette">
            Five tones drawn from brushed metal, natural stone and the watchmaker’s bench.
          </SectionTitle>
          <Palette />
        </section>
        <section id="typography" className="chapter">
          <SectionTitle label="Typography" title="Type &amp; rhythm" />
          <div className="specimen-grid">
            <article className="specimen type-specimen">
              <span className="eyebrow">Display serif</span>
              <div aria-hidden="true" className="sample-serif">
                Aa<span>Rr</span>
              </div>
              <h3>Instrument Serif</h3>
              <p>For editorial headlines, collection names and the Valtier signature.</p>
            </article>
            <article className="specimen type-specimen">
              <span className="eyebrow">Interface sans</span>
              <div aria-hidden="true" className="sample-sans">
                Aa<span>09</span>
              </div>
              <h3>Inter</h3>
              <p>For product specifications, prices, navigation and form controls.</p>
            </article>
          </div>
          <div className="spacing-scale">
            <span className="eyebrow">Spacing scale</span>
            <ul>
              {[1, 2, 3, 4, 6, 8, 12, 16].map((unit) => (
                <li key={unit}>
                  <i style={{ width: `calc(var(--spacing) * ${unit})` }} />
                  {unit * 4} px
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section id="components" className="chapter">
          <SectionTitle label="Components" title="Interface elements" />
          <ComponentsDemo />
        </section>
        <section id="collection" className="chapter">
          <SectionTitle label="Collection" title="Contour variants" />
          <CollectionDemo />
        </section>
      </main>
      <footer>
        <div className="frame footer-inner">
          <span className="wordmark">VALTIER</span>
          <a href="#overview">Back to overview</a>
        </div>
      </footer>
    </>
  );
}
