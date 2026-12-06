"use client";

import { useState } from "react";

const videos = [
  [
    "VXfAw4Jy2Ak",
    "Mission Mornings Episode 1 — Servants"
  ],
  [
    "VE_9pypmIpM",
    "A Moment with the Message — Romans 6:1–14"
  ],
  [
    "FVz-B7izpnw",
    "Mission Mornings Episode 2 — Let Perseverance Finish Its Work"
  ],
  [
    "Boe20rap9oM",
    "A Moment With The Message — John 15:1–17"
  ],
  [
    "ly5bPMKp3iI",
    "Mission Mornings Episode 3 — The Crown of Life"
  ],
  [
    "qSTuktkQ0Oc",
    "Mission Mornings Episode 4 — The Diaspora of Christ"
  ],
  [
    "MfYhNFYe6zM",
    "Mission Mornings Episode 5 — Persuade Others"
  ],
  [
    "ieiN17ONUNw",
    "Mission Mornings Episode 6 — Love One Another"
  ],
  [
    "XvGX_WQRq5s",
    "Mission Mornings Episode 7 — My Food"
  ],
  [
    "_jDY6us86TI",
    "Mission Mornings Episode 8 — After All Is Said & Done"
  ],
  [
    "I4MHyhOJz_I",
    "Mission Mornings Episode 9 — What is most important?"
  ],
  [
    "Zmhqo1W2bjA",
    "Richard Rites… These Lives"
  ],
  [
    "i9UpH_iLvoI",
    "Mission Mornings Episode 10 — Here Am I, Send Me"
  ],
  [
    "HOgxaCj5SDU",
    "Mission Mornings Episode 11 — Redeeming The Time"
  ],
  [
    "5lB0dv3pRfI",
    "Mission Mornings Episode 12 — Parents On the Mission"
  ],
  [
    "C1uF1VRwjHE",
    "Mission Morning Episode 13 — Parents on the Mission Pt 2"
  ],
  [
    "3h86KIypWOg",
    "Mission Morning Episode 14 — Salt & Light"
  ],
  [
    "dUpNattw1IY",
    "Mission Mornings Episode 15 — The Debt of Love"
  ]
];

export default function MissionMorningPlayer() {
  const [index, setIndex] = useState(0);
  const [id, title] = videos[index];
  return (
    <div className="min-w-0">
      <div className="aspect-video bg-black">
        <iframe key={id} className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=0`} title={title} loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
      </div>
      <p className="mt-4 text-base font-semibold text-muted" aria-live="polite">Video {index + 1} of {videos.length}</p>
      <h3 className="mt-1 text-2xl text-navy">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="btn btn-line text-navy disabled:opacity-40 disabled:cursor-not-allowed" disabled={index === 0} onClick={() => setIndex(i => Math.max(0, i - 1))}>Previous video</button>
        <button type="button" className="btn btn-navy disabled:opacity-40 disabled:cursor-not-allowed" disabled={index === videos.length - 1} onClick={() => setIndex(i => Math.min(videos.length - 1, i + 1))}>Next video</button>
      </div>
      <label htmlFor="mission-video-select" className="mt-5 block text-lg font-semibold text-navy">Choose a video</label>
      <select id="mission-video-select" value={index} onChange={e => setIndex(Number(e.target.value))} className="mt-2 block w-full min-w-0 rounded border border-line bg-white p-3 text-lg text-navy">
        {videos.map(([videoId, name], i) => <option key={videoId} value={i}>{i + 1}. {name}</option>)}
      </select>
    </div>
  );
}
