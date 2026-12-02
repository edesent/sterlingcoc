/**
 * The church's own logo (December 2026): a tree with roots, in deep green.
 * The files in public/logo were cut from the artwork Richard sent, so the
 * shape is theirs exactly. `tree` is the mark alone; `full` is the mark with
 * "Sterling City Church of Christ" lettered beneath it.
 */
const FILES = {
  tree: { w: 729, h: 787, green: "/logo/tree-green.png", white: "/logo/tree-white.png" },
  full: { w: 1072, h: 1035, green: "/logo/sterling-city-logo-green.png", white: "/logo/sterling-city-logo-white.png" },
};

export default function Logo({
  className = "",
  kind = "tree",
  tone = "green",
  title = "Sterling City Church of Christ",
}: {
  className?: string;
  kind?: "tree" | "full";
  tone?: "green" | "white";
  title?: string;
}) {
  const f = FILES[kind];
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={f[tone]} width={f.w} height={f.h} alt={title} className={className} />;
}
