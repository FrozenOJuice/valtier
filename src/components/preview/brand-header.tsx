export function BrandHeader() {
  return (
    <>
      <header className="masthead">
        <div className="frame masthead-inner">
          <a className="wordmark" href="#overview" aria-label="Valtier, back to overview">
            VALTIER
          </a>
          <span className="masthead-title">Design System</span>
          <span className="release">
            <i aria-hidden="true" />
            Internal reference <span>v0.1</span>
          </span>
        </div>
      </header>
      <section className="hero" id="overview" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="frame hero-frame">
          <div className="hero-copy">
            <div className="eyebrow hero-label">
              <i aria-hidden="true" />
              Brand foundations
            </div>
            <h1 id="hero-title">
              Time, <em>refined.</em>
            </h1>
            <p>
              The visual language and interface standards
              <br className="desktop-break" /> of Valtier watchmaking.
            </p>
          </div>
          <div className="dial-study" aria-hidden="true" />
          <div className="study-caption">
            <span aria-hidden="true" />
            Dial study <b>/</b> Plan view
          </div>
        </div>
      </section>
    </>
  );
}
