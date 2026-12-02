/**
 * The church's own mark, redrawn: a cross woven from four upright and four
 * level strands, as on their banner. `gap` must match the background it sits
 * on, because the weave is drawn by breaking the strand that passes under.
 */
const V = [33.5, 43.5, 53.5, 63.5];
const H = [30, 40, 50, 60];
const T = 5;

export default function Logo({
  className = "",
  gap = "var(--paper)",
  title = "Sterling City Church of Christ",
}: {
  className?: string;
  gap?: string;
  title?: string;
}) {
  const g = 1.5;
  return (
    <svg viewBox="0 0 102 124" className={className} role="img" aria-label={title} fill="currentColor">
      {/* uprights: the two middle strands stand taller */}
      {V.map((x, i) => {
        const inner = i === 1 || i === 2;
        return <rect key={`v${x}`} x={x} y={inner ? 2 : 9} width={T} height={inner ? 120 : 108} />;
      })}
      {/* where a level strand passes over, break the upright */}
      {V.map((x, i) =>
        H.map((y, j) => ((i + j) % 2 === 1 ? <rect key={`a${i}${j}`} x={x} y={y - g} width={T} height={T + g * 2} fill={gap} /> : null)),
      )}
      {H.map((y, j) => {
        const inner = j === 1 || j === 2;
        return <rect key={`h${y}`} x={inner ? 2 : 8} y={y} width={inner ? 98 : 86} height={T} />;
      })}
      {/* where an upright passes over, break the level strand and redraw the upright */}
      {V.map((x, i) =>
        H.map((y, j) =>
          (i + j) % 2 === 0 ? (
            <g key={`b${i}${j}`}>
              <rect x={x - g} y={y} width={T + g * 2} height={T} fill={gap} />
              <rect x={x} y={y - g} width={T} height={T + g * 2} />
            </g>
          ) : null,
        ),
      )}
    </svg>
  );
}
