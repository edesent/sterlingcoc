import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import SermonList from "@/components/SermonList";
import { addDays, fmtDay, nowInChurch, weekday } from "@/lib/schedule";
import { centennial, church, pastor, sermons } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sermons",
  alternates: { canonical: "/sermons" },
  description: "The sermon archive of the Sterling City Church of Christ. Listen again, catch up on a Sunday you missed, or share a lesson.",
};

/** The next few Sundays, so the archive shows where each lesson will land. */
function comingSundays(n: number) {
  const out: string[] = [];
  let d = nowInChurch().date;
  while (weekday(d) !== 0) d = addDays(d, 1);
  for (let i = 0; i < n; i++) out.push(addDays(d, i * 7));
  return out;
}

export default function Sermons() {
  const sorted = [...sermons].sort((a, b) => b.date.localeCompare(a.date));
  const latest = sorted[0];
  const coming = comingSundays(5);

  return (
    <>
      <PageHead label="Sermon archive" title="Every Sunday’s lesson, kept in one place.">
        Listen again, catch up on a Sunday you missed, or send a lesson to someone who needs it. In {centennial.year}{" "}
        the lessons follow the year’s theme: {centennial.theme}.
      </PageHead>

      {latest && (
        <section className="bg-navy text-white">
          <div className="wrap grid gap-8 py-14 md:grid-cols-[1.4fr_1fr] md:items-center md:py-20">
            <div>
              {latest.youtubeId ? (
                <div className="aspect-video bg-black">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${latest.youtubeId}`}
                    title={latest.title}
                    loading="lazy"
                    allow="accelerometer; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : latest.audioUrl ? (
                <audio controls preload="none" src={latest.audioUrl} className="w-full" />
              ) : null}
            </div>
            <div>
              <p className="label text-glass-light">Latest lesson</p>
              <h2 className="mt-2 text-4xl">{latest.title}</h2>
              <p className="mt-3 text-white/85">
                <span className="time">{fmtDay(latest.date, { month: "long", day: "numeric", year: "numeric" })}</span>
                {latest.text && <> · {latest.text}</>}
                {latest.speaker && <> · {latest.speaker}</>}
              </p>
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="wrap py-16 md:py-20">
          {sorted.length > 0 ? (
            <SermonList sermons={sorted} />
          ) : (
            <div className="grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
              <div>
                <h2 className="text-4xl text-navy">The archive opens with the next lesson</h2>
                <p className="mt-4 text-lg text-ink/85">
                  Each Sunday’s lesson will be posted here after worship, with its date, its passage and who preached.
                  These are the Sundays coming up.
                </p>
                <ol className="mt-8 divide-y divide-line border-y border-line">
                  {coming.map((d) => (
                    <li key={d} className="grid grid-cols-[1fr_auto] items-center gap-4 py-4">
                      <span>
                        <span className="time block text-lg font-semibold text-navy">
                          {fmtDay(d, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                        </span>
                        <span className="text-muted">{pastor.name}</span>
                      </span>
                      <span className="label text-sm text-muted">Posted after worship</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="border-l-4 border-glass bg-white/70 p-6 md:p-8">
                <h3 className="text-2xl text-navy">How a lesson gets here</h3>
                <ol className="mt-4 list-decimal space-y-3 pl-5 text-ink/85">
                  <li>Record the lesson on a phone on the pulpit, or with a camera at the back.</li>
                  <li>Send the recording in, or post the video to YouTube or Facebook.</li>
                  <li>It appears on this page with its date, title and passage, and stays in the archive.</li>
                </ol>
                <p className="mt-5 text-ink/85">
                  People can then search the archive by title, passage or speaker.
                </p>
              </div>
            </div>
          )}
          {church.youtube && sorted.length > 0 && (
            <p className="mt-10 text-lg">
              Earlier lessons are on{" "}
              <a href={church.youtube} target="_blank" rel="noopener" className="font-semibold text-brick-deep underline underline-offset-4">
                our YouTube channel
              </a>
              .
            </p>
          )}
          <p className="mt-14 text-lg">
            Rather hear it in person?{" "}
            <Link href="/visit" className="font-semibold text-brick-deep underline underline-offset-4">
              Come on Sunday
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
