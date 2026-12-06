"use client";
import { useEffect, useRef, useState } from "react";

const slides: { src: string; alt: string }[] = [
  { src: "/photos/thanksgiving/facility-electrical-upgrade.jpg", alt: "Volunteers installing a new electrical panel on the fellowship hall" },
  { src: "/photos/thanksgiving/facility-painting-1.jpg", alt: "Volunteers painting the fellowship hall walls ahead of the Thanksgiving service" },
  { src: "/photos/thanksgiving/facility-painting-2.jpg", alt: "Volunteers repainting the fellowship hall window trim" },
  { src: "/photos/thanksgiving/facility-painting-3.jpg", alt: "Volunteers finishing wall and trim work in the fellowship hall" },
  { src: "/photos/thanksgiving/fellowship-hall-set-1.jpg", alt: "The fellowship hall set with tables for the Community Thanksgiving Service" },
  { src: "/photos/thanksgiving/fellowship-hall-set-2.jpg", alt: "Tables decorated with fall centerpieces in the fellowship hall" },
  { src: "/photos/thanksgiving/fellowship-hall-centerpiece.jpg", alt: "A Thanksgiving welcome table with a harvest backdrop and centerpiece" },
  { src: "/photos/thanksgiving/fellowship-hall-set-3.jpg", alt: "The fellowship hall ready to welcome guests for the Community Thanksgiving Service" },
];
export default function ThanksgivingSlideshow() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || !playing || slides.length < 2) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % slides.length), 5500);
    return () => window.clearInterval(timer);
  }, [visible, playing]);
  return <div ref={ref}>
    <div className="relative aspect-video overflow-hidden bg-paper-deep border border-line">
      {slides.length === 0 ? <div className="flex h-full items-center justify-center p-6 text-center text-muted">Thanksgiving photo slideshow — awaiting selected photographs for this preview.</div> :
      slides.map((slide, i) => <img key={slide.src} src={slide.src} alt={slide.alt} aria-hidden={i !== index} className="absolute inset-0 h-full w-full object-contain transition-opacity duration-700 motion-reduce:transition-none" style={{opacity: i === index ? 1 : 0}} />)}
    </div>
    {slides.length > 1 && <div className="mt-3 flex flex-wrap items-center gap-3">
      <button className="btn btn-line text-navy" onClick={() => {setPlaying(false); setIndex(i => (i + slides.length - 1) % slides.length);}}>Previous</button>
      <button className="btn btn-line text-navy" onClick={() => setPlaying(p => !p)}>{playing ? "Pause" : "Play"}</button>
      <button className="btn btn-line text-navy" onClick={() => {setPlaying(false); setIndex(i => (i + 1) % slides.length);}}>Next</button>
      <span className="text-muted">{index + 1} / {slides.length}</span>
    </div>}
    <p className="mt-3 text-sm text-muted">A glimpse of what we can accomplish together.</p>
  </div>;
}
