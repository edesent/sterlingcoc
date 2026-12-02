/**
 * Geometry for the centennial window: ten panes of leaded glass, stacked,
 * January at the sill and October under the gable. The pieces are worked out
 * from a fixed seed, so the window looks the same on every visit.
 */

export const WIN = { x: 132, y: 296, w: 136, paneH: 41, panes: 10 };

const GLASS = ["#1d7f77", "#1f6f96", "#2a9a86", "#165e7a", "#58b59e", "#134f5c", "#3d8fb0", "#7cc7b4", "#0f6b63", "#2f7fa3"];
/** A warm piece now and then, like the amber in old church glass. */
const WARM = ["#d9a441", "#c7772e"];

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

export type Piece = { d: string; fill: string };
export type Pane = { index: number; x: number; y: number; w: number; h: number; pieces: Piece[] };

/** index 0 = January (the bottom pane) … 9 = October (the top pane). */
export function buildPanes(): Pane[] {
  const out: Pane[] = [];
  for (let i = 0; i < WIN.panes; i++) {
    const rand = rng(1927 + i * 97);
    const x = WIN.x;
    const y = WIN.y + (WIN.panes - 1 - i) * WIN.paneH;
    const w = WIN.w;
    const h = WIN.paneH;
    const cols = 4;
    const rows = 2;
    const pts: [number, number][][] = [];
    for (let r = 0; r <= rows; r++) {
      pts.push([]);
      for (let c = 0; c <= cols; c++) {
        const edgeX = c === 0 || c === cols;
        const edgeY = r === 0 || r === rows;
        const px = x + (w * c) / cols + (edgeX ? 0 : (rand() - 0.5) * (w / cols) * 0.7);
        const py = y + (h * r) / rows + (edgeY ? 0 : (rand() - 0.5) * (h / rows) * 0.8);
        pts[r].push([r1(px), r1(py)]);
      }
    }
    const pieces: Piece[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const a = pts[r][c];
        const b = pts[r][c + 1];
        const d = pts[r + 1][c + 1];
        const e = pts[r + 1][c];
        const pick = () => (rand() < 0.11 ? WARM[Math.floor(rand() * WARM.length)] : GLASS[Math.floor(rand() * GLASS.length)]);
        if (rand() < 0.55) {
          // split the quad along a diagonal into two pieces
          const flip = rand() < 0.5;
          const t1 = flip ? [a, b, d] : [a, b, e];
          const t2 = flip ? [a, d, e] : [b, d, e];
          for (const t of [t1, t2]) pieces.push({ d: `M${t.map((p) => p.join(" ")).join("L")}Z`, fill: pick() });
        } else {
          pieces.push({ d: `M${[a, b, d, e].map((p) => p.join(" ")).join("L")}Z`, fill: pick() });
        }
      }
    }
    out.push({ index: i, x, y, w, h, pieces });
  }
  return out;
}
