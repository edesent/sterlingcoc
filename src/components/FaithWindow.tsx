"use client";

import { useMemo, useState } from "react";
import { buildPanes, WIN } from "@/lib/window";
import type { Month } from "@/lib/site";
import type { Phase } from "@/lib/centennial";

/**
 * The centennial window. A line drawing of the church front with its tall
 * sanctuary window, redrawn as ten panes: January at the sill, October under
 * the gable. A pane lights when its month begins. Tap or hover a pane (or use
 * the arrows) to read what that month holds.
 */
export default function FaithWindow({
  months,
  phase,
  lit,
  current,
}: {
  months: Month[];
  phase: Phase;
  lit: number;
  current: number;
}) {
  const panes = useMemo(buildPanes, []);
  const [active, setActive] = useState(current);
  const m = months[active];
  const top = WIN.y;
  const bottom = WIN.y + WIN.paneH * WIN.panes;
  const preview = phase === "before";

  const state =
    phase === "before"
      ? "Begins January 2027"
      : phase === "after"
        ? "All ten panes are lit"
        : active < lit - 1
          ? "Lit"
          : active === lit - 1
            ? "This month"
            : "Still to come";

  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,24rem)_1fr] lg:gap-16">
      <div className="mx-auto w-full max-w-[19rem] md:max-w-none">
        <svg viewBox="0 0 400 760" className={preview ? "window-preview w-full" : "w-full"} role="img" aria-label="A drawing of the church front. Its tall window has ten panes, one for each month of the centennial year.">
          <defs>
            <pattern id="facade-brick" width="32" height="16" patternUnits="userSpaceOnUse">
              <rect width="32" height="16" fill="#b77b56" />
              <path d="M0 0H32 M0 8H32 M0 16H32 M16 0V8 M0 8V16 M32 8V16" stroke="#e4c3a1" strokeWidth="1" opacity=".7"/>
            </pattern>
          </defs>
          {/* Front elevation adapted from the congregation's exterior photograph. */}
          <path d="M20 540H380V722H20Z" fill="url(#facade-brick)" stroke="var(--bronze)" strokeWidth="2"/>
          <path d="M5 550L30 505H370L395 550Z" fill="#65544b" stroke="var(--navy)" strokeWidth="2"/>
          {Array.from({length:12},(_,i)=><path key={i} d={`M${30+i*30} 505l-8 45`} stroke="#9b8474" strokeWidth="2"/>)}
          <path d="M34 575H68V722H34Z M332 575H366V722H332Z" fill="#345c59" stroke="#e6d6b8" strokeWidth="5"/>
          <path d="M82 312L200 180L318 312V722H82Z" fill="url(#facade-brick)" stroke="var(--bronze)" strokeWidth="2"/>
          <path d="M200 12L187 153H213Z" fill="#d8d0bc" stroke="var(--navy)" strokeWidth="2"/>
          <path d="M181 153H219V181H181Z" fill="#c7bda7" stroke="var(--navy)" strokeWidth="2"/>
          <path d="M68 320L200 172L332 320" fill="none" stroke="#e9d9bc" strokeWidth="13" strokeLinejoin="round"/>
          <path d="M68 314L200 166L332 314" fill="none" stroke="#65544b" strokeWidth="5" strokeLinejoin="round"/>
          <path d="M8 722H392" stroke="var(--navy)" strokeWidth="3"/>
          <path d="M120 722V708H280V722" fill="#b77b56" stroke="var(--bronze)" strokeWidth="2"/>
          {/* the window */}
          <rect x={WIN.x - 5} y={top - 5} width={WIN.w + 10} height={bottom - top + 10} fill="var(--navy-deep)" />
          {panes.map((p) => {
            const isLit = preview || p.index < lit;
            return (
              <g
                key={p.index}
                className="pane"
                data-lit={isLit}
                data-active={p.index === active}
                style={{ ["--i" as string]: p.index }}
                onMouseEnter={() => setActive(p.index)}
                onClick={() => setActive(p.index)}
              >
                {p.pieces.map((pc, k) => (
                  <path key={k} d={pc.d} fill={pc.fill} stroke="var(--navy-deep)" strokeWidth="1.6" strokeLinejoin="round" />
                ))}
                <rect x={p.x} y={p.y} width={p.w} height={p.h} fill="transparent" stroke="var(--navy-deep)" strokeWidth="3.5" />
              </g>
            );
          })}
          {/* Vertical mullions echo the actual sanctuary glazing. */}
          {[1,2,3].map(i=><path key={i} d={`M${WIN.x+WIN.w*i/4} ${top}V${bottom}`} stroke="#e0d4b9" strokeWidth="3" pointerEvents="none"/>)}
          {/* the pane you are reading */}
          <rect
            x={WIN.x - 2}
            y={panes[active].y - 2}
            width={WIN.w + 4}
            height={WIN.paneH + 4}
            fill="none"
            stroke="var(--brick)"
            strokeWidth="4"
            pointerEvents="none"
          />
          {/* month names beside the panes */}
          {panes.map((p) => (
            <text
              key={`t${p.index}`}
              x={WIN.x - 12}
              y={p.y + p.h / 2 + 5}
              textAnchor="end"
              fontSize="13"
              letterSpacing="1.5"
              fontWeight={700}
              fill={p.index === active ? "var(--brick-deep)" : "var(--navy)"}
              opacity={p.index === active ? 1 : 0.7}
              style={{ fontFamily: "var(--font-label)" }}
            >
              {months[p.index].name.slice(0, 3).toUpperCase()}
            </text>
          ))}
        </svg>
      </div>

      <div>
        <div aria-live="polite" className="border-l-4 border-brick bg-white/70 p-6 md:p-8">
          <p className="label flex flex-wrap items-center gap-x-3 text-brick-deep">
            <span>
              Pane <span className="time">{active + 1}</span> of <span className="time">10</span>
            </span>
            <span className="text-muted">{state}</span>
          </p>
          <h3 className="mt-2 text-4xl md:text-5xl">{m.name}</h3>
          {m.focus && <p className="mt-3 font-display text-xl font-semibold text-navy md:text-2xl">{m.focus}</p>}
          <p className="mt-3 max-w-xl text-lg text-ink/85">
            {m.detail ?? `Plans for ${m.name} are still being made. They will be posted here as soon as they are set.`}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setActive((a) => Math.max(0, a - 1))}
              disabled={active === 0}
              className="btn btn-line min-h-12 px-5 text-navy disabled:opacity-35"
              aria-label="Earlier month"
            >
              ← Earlier
            </button>
            <button
              type="button"
              onClick={() => setActive((a) => Math.min(months.length - 1, a + 1))}
              disabled={active === months.length - 1}
              className="btn btn-line min-h-12 px-5 text-navy disabled:opacity-35"
              aria-label="Later month"
            >
              Later →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
