const wordmark = [
  "M0 0h22l43 104L108 0h22L75 132H55Z",
  "M145 132 200 0h21l55 132h-22l-14-35h-59l-14 35Zm43-53h45l-22-55Z",
  "M305 0h21v113h87v19H305Z",
  "M420 0h126v19h-52v113h-21V19h-53Z",
  "M578 0h21v132h-21Z",
  "M638 0h105v19h-84v36h73v18h-73v40h85v19H638Z",
  "M779 0h66c28 0 45 15 45 39 0 20-12 33-31 37l43 56h-26l-40-53h-36v53h-21Zm21 19v42h44c17 0 25-8 25-22 0-13-8-20-25-20Z",
];

export function Arrival() {
  return (
    <section className="arrival" aria-labelledby="arrival-title">
      <div className="arrival-composition">
        <svg
          className="arrival-signature"
          viewBox="0 0 475 600"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M-40-35 198 546h42L484-35M6-35l213 523L438-35"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="arrival-lockup">
          <p>Time takes many forms.</p>
          <h1 id="arrival-title">
            <span className="sr-only">VALTIER</span>
            <svg viewBox="0 0 902 132" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="arrival-letter-metal" x2="0" y2="1">
                  <stop offset="0" stopColor="#262e3a" />
                  <stop offset=".53" stopColor="#404d61" />
                  <stop offset="1" stopColor="#171f2b" />
                </linearGradient>
              </defs>
              <g fill="url(#arrival-letter-metal)" fillRule="evenodd">
                {wordmark.map((letter) => (
                  <path key={letter} d={letter} />
                ))}
              </g>
            </svg>
          </h1>
          <a className="arrival-action" href="#collections">
            Explore collections <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
