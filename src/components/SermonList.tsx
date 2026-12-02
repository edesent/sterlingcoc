"use client";

import { useState } from "react";
import type { Sermon } from "@/lib/site";

const day = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" });

/** The searchable archive. Shown as soon as `sermons` in site.ts has an entry. */
export default function SermonList({ sermons }: { sermons: Sermon[] }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const needle = q.trim().toLowerCase();
  const list = needle
    ? sermons.filter((s) => [s.title, s.text, s.speaker, day(s.date)].filter(Boolean).join(" ").toLowerCase().includes(needle))
    : sermons;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-4xl text-navy">All lessons</h2>
        <label className="w-full max-w-sm">
          <span className="field-label">Search by title, passage or speaker</span>
          <input className="field" type="search" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {list.map((s) => {
          const id = s.date + s.title;
          return (
            <li key={id} className="py-5">
              <button type="button" onClick={() => setOpen(open === id ? null : id)} aria-expanded={open === id} className="grid w-full grid-cols-[1fr_auto] items-center gap-4 text-left">
                <span>
                  <span className="block font-display text-2xl font-bold text-navy">{s.title}</span>
                  <span className="text-muted">
                    <span className="time">{day(s.date)}</span>
                    {s.text && <> · {s.text}</>}
                    {s.speaker && <> · {s.speaker}</>}
                  </span>
                </span>
                <span className="label text-brick-deep">{open === id ? "Close" : s.youtubeId ? "Watch" : "Listen"}</span>
              </button>
              {open === id && (
                <div className="mt-4">
                  {s.youtubeId ? (
                    <div className="aspect-video max-w-3xl bg-black">
                      <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${s.youtubeId}`} title={s.title} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
                    </div>
                  ) : s.audioUrl ? (
                    <audio controls src={s.audioUrl} className="w-full max-w-3xl" />
                  ) : (
                    <p className="text-muted">The recording for this lesson has not been posted yet.</p>
                  )}
                </div>
              )}
            </li>
          );
        })}
        {list.length === 0 && <li className="py-6 text-muted">Nothing matches that search.</li>}
      </ul>
    </div>
  );
}
