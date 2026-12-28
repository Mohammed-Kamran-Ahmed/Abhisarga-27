type MarqueeTitleProps = { staticMode?: boolean };

const letters = Array.from("ABHISARGA");

export function MarqueeTitle({ staticMode = false }: MarqueeTitleProps) {
  return (
    <div className={`story-title-frame${staticMode ? " story-title-frame--static" : ""}`}>
      <div className="story-title-panel">
        <div className="story-title-content">
          <h2 className="story-title" aria-label="Abhisarga 2027">
            {letters.map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                aria-hidden="true"
                style={{ "--i": index, "--r": letters.length - index - 1 } as React.CSSProperties}
              >
                {letter}
              </span>
            ))}
          </h2>
          <p className="story-title-sub">2027 · 11–13 March · IIIT Sri City</p>
        </div>
      </div>
    </div>
  );
}
