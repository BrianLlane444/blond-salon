export function RibbonArt() {
  return (
    <div className="hero-art" role="img" aria-label="Abstract golden ribbons on an olive background, a visual concept for Blond">
      <div className="art-top"><span>THE BLOND EDIT</span><span>01 / A MOMENT FOR YOU</span></div>
      <svg className="ribbons" viewBox="0 0 500 650" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="gold" x1="100" y1="80" x2="440" y2="560" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ddd0a5" /><stop offset=".5" stopColor="#a39066" /><stop offset="1" stopColor="#e9dfbe" />
          </linearGradient>
        </defs>
        <g stroke="url(#gold)" strokeWidth="2" opacity=".85">
          {Array.from({ length: 12 }, (_, index) => {
            const offset = index * 14;
            return <path key={index} transform={`translate(${offset} 0)`} d="M310-60C35 105 510 200 215 375S90 600 355 710" />;
          })}
        </g>
      </svg>
      <span className="art-word" aria-hidden="true">b.</span>
      <div className="art-bottom"><span>BLOND</span><span>BEAUTY, IN YOUR OWN WAY.</span></div>
    </div>
  );
}
