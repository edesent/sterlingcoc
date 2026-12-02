import { buildPanes } from "@/lib/window";

/** The numeral 100, cut from the same glass as the window. `id` must be unique on the page. */
export default function Hundred({ id, className = "" }: { id: string; className?: string }) {
  const panes = buildPanes();
  const rows = [panes[3], panes[6], panes[8]];
  const w = panes[0].w;
  const h = panes[0].h;
  return (
    <svg viewBox="0 0 560 250" className={className} role="img" aria-label="100">
      <defs>
        <pattern id={id} width={w} height={h * rows.length} patternUnits="userSpaceOnUse" patternTransform="scale(1.35)">
          {rows.map((p, r) => (
            <g key={r} transform={`translate(${-p.x} ${-p.y + r * h})`}>
              {p.pieces.map((pc, k) => (
                <path key={k} d={pc.d} fill={pc.fill} stroke="#0a2b1a" strokeWidth="1.3" />
              ))}
            </g>
          ))}
        </pattern>
      </defs>
      <text
        x="280"
        y="212"
        textAnchor="middle"
        fontSize="270"
        fontWeight={900}
        letterSpacing="-6"
        fill={`url(#${id})`}
        stroke="#0a2b1a"
        strokeWidth="2.5"
        style={{ fontFamily: "var(--font-display)" }}
      >
        100
      </text>
    </svg>
  );
}
