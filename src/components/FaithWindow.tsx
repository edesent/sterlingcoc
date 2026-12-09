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
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="mx-auto w-full">
        <svg viewBox="-1140 0 2260 750" className={preview ? "window-preview w-full" : "w-full"} role="img" aria-label="A drawing of the church front. Its tall window has ten panes, one for each month of the centennial year.">
          <defs>
            <pattern id="facade-brick" width="32" height="16" patternUnits="userSpaceOnUse"><rect width="32" height="16" fill="#b7815e"/><path d="M0 0H32 M0 8H32 M0 16H32 M16 0V8 M0 8V16 M32 8V16" stroke="#e4c3a1" strokeWidth="1"/></pattern>
          </defs>
          <path d="M-1080 560H-110V722H-1080Z M480 560H710V722H480Z M945 560H980V722H945Z M1020 560H1055V722H1020Z" fill="url(#facade-brick)" stroke="#916548" strokeWidth="2"/>
          <path d="M-1120 560L-1080 480H-100V560Z M480 480H1050L1090 560H480Z" fill="#65544b" stroke="#514940" strokeWidth="3"/>
          {Array.from({length:24},(_,i)=><path key={i} d={`M${-1080+i*42} 480l-18 80`} stroke="#9b8474" strokeWidth="3"/>)}
          {Array.from({length:14},(_,i)=><path key={i} d={`M${490+i*40} 480l18 80`} stroke="#9b8474" strokeWidth="3"/>)}
          <rect x="-700" y="580" width="65" height="142" fill="#294d48" stroke="#d5c5ac" strokeWidth="8"/>
          {[-245,-210,-175,550,585,620].map(x=><rect key={x} x={x} y="580" width="20" height="110" fill="#294d48" stroke="#d5c5ac" strokeWidth="4"/>)}
          <path d="M-110 380L200 218L510 380V722H-110Z" fill="url(#facade-brick)" stroke="#916548" strokeWidth="3"/>
          <path d="M200 12L185 205H215Z" fill="#d8d0bc" stroke="#777b72" strokeWidth="3"/>
          <rect x="176" y="202" width="48" height="24" fill="#c7bda7"/>
          <path d="M-125 382L200 212L525 382" fill="none" stroke="#e9d9bc" strokeWidth="15" strokeLinejoin="round"/>
          <path d="M-125 374L200 204L525 374" fill="none" stroke="#65544b" strokeWidth="6" strokeLinejoin="round"/>
          <path d="M-1130 722H1100" stroke="#65785b" strokeWidth="4"/>
          <path d="M110 722V708H290V722" fill="#b7815e" stroke="#916548" strokeWidth="3"/>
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
            stroke="#ffdb80"
            strokeWidth="12"
            pointerEvents="none"
          />
          <rect x={WIN.x} y={panes[active].y} width={WIN.w} height={WIN.paneH} fill="#ffdb80" fillOpacity=".45" pointerEvents="none"/>
          {/* month names beside the panes */}
          {panes.map((p) => (
            <text
              key={`t${p.index}`}
              x={WIN.x - 18}
              y={p.y + p.h / 2 + 5}
              textAnchor="end"
              fontSize="24"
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

      <div className="mx-auto max-w-3xl">
        <div className="mb-4 grid grid-cols-5 gap-2 sm:grid-cols-10" aria-label="Choose a month">{months.map((month,i)=><button key={month.name} type="button" aria-pressed={active===i} onClick={()=>setActive(i)} className={`min-h-12 border border-line px-1 text-sm font-semibold ${active===i ? "bg-navy text-white" : "bg-white/70 text-navy"}`}>{month.name.slice(0,3)}</button>)}</div>
        <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,13rem)_1fr] md:gap-10">
          <div className="mx-auto w-full max-w-[13rem]">
            <p className="label mb-3 text-center text-brick-deep">The window in focus</p>
            <svg viewBox="75 280 220 442" className={preview ? "window-preview w-full" : "w-full"} aria-label="Enlarged sanctuary window">
              <rect x={WIN.x-5} y={top-5} width={WIN.w+10} height={bottom-top+10} fill="var(--navy-deep)"/>
              {panes.map(p=><g key={p.index} className="pane" data-lit={preview || p.index<lit} data-active={p.index===active} style={{["--i" as string]:p.index}} role="button" tabIndex={0} aria-label={months[p.index].name} aria-pressed={p.index===active} onClick={()=>setActive(p.index)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setActive(p.index)}}}>
                {p.pieces.map((pc,k)=><path key={k} d={pc.d} fill={pc.fill} stroke="var(--navy-deep)" strokeWidth="1.6"/>)}
                <rect x={p.x} y={p.y} width={p.w} height={p.h} fill="transparent" stroke="var(--navy-deep)" strokeWidth="3"/>
              </g>)}
              {[1,2,3].map(i=><path key={i} d={`M${WIN.x+WIN.w*i/4} ${top}V${bottom}`} stroke="#e0d4b9" strokeWidth="3" pointerEvents="none"/>)}
              <rect x={WIN.x} y={panes[active].y} width={WIN.w} height={WIN.paneH} fill="#ffdb80" fillOpacity=".38" stroke="#e5ad43" strokeWidth="5" pointerEvents="none"/>
              {panes.map(p=><text key={p.index} x={WIN.x-12} y={p.y+p.h/2+5} textAnchor="end" fontSize="15" fontWeight={p.index===active?800:500} fill={p.index===active?"var(--brick-deep)":"var(--navy)"}>{months[p.index].name.slice(0,3).toUpperCase()}</text>)}
              <path d={`M278 ${panes[active].y+WIN.paneH/2}h13l-5 -5m5 5l-5 5`} stroke="var(--brick-deep)" strokeWidth="3" fill="none"/>
            </svg>
            <p className="mt-2 text-center text-sm text-muted">Gold marks the selected month.</p>
          </div>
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
    </div>
  );
}
