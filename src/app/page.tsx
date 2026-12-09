import Image from "next/image";
import Link from "next/link";
import { weeklyReflection } from "@/lib/weekly-reflection";
import Phone from "@/components/Phone";
import { fmtTime, nextService, relativeDay } from "@/lib/schedule";
import { centennial, church, giving, pastor, services } from "@/lib/site";

const PHOTO_ALT =
  "The Sterling City Church of Christ: a tan brick building with a steep gable, a tall strip of green and blue glass, and a white steeple, seen under bare pecan branches and a wide cloudy sky.";

export default function Home() {
  const next = nextService();

  return (
    <>
      {/* ───────── Permanent identity first; our centennial remains a prominent second chapter. ───────── */}
      <section className="relative bg-navy-deep text-white">
        <div className="relative h-[62vw] max-h-[30rem] min-h-[17rem] md:absolute md:inset-0 md:h-auto md:max-h-none">
          <Image
            src="/photos/church-building-steeple.jpg"
            alt={PHOTO_ALT}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[52%_38%] md:object-[60%_30%]"
          />
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(7,30,18,0.94)_0%,rgba(7,30,18,0.82)_30%,rgba(7,30,18,0.28)_58%,rgba(7,30,18,0)_78%)] md:block" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-deep to-transparent md:hidden" />
        </div>

        <div className="wrap relative md:flex md:min-h-[min(46rem,calc(100vh-5rem))] md:items-center">
          <div className="max-w-[42rem] pb-12 pt-6 md:py-24">
            <p className="label text-glass-light on-photo">Rooted in faith · Growing together</p>
            <h1 className="mt-4 text-[2.9rem] leading-[0.98] on-photo sm:text-6xl lg:text-[5.4rem]">
              You are welcome here.
            </h1>
            <p className="mt-6 max-w-xl font-display text-2xl font-semibold leading-snug text-white on-photo md:text-[1.7rem]">
              We exist to Honor God and Love Our Neighbors.
            </p>
            <figure className="mt-6 max-w-xl border-l-2 border-brick pl-5">
              <blockquote className="font-display text-lg font-semibold leading-relaxed text-white on-photo md:text-xl">
                “Follow God’s example, therefore, as dearly loved children and walk in the way of love…”
              </blockquote>
              <figcaption className="label mt-2 text-glass-light on-photo">Ephesians 5:1–2</figcaption>
            </figure>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/visit" className="btn btn-brick">
                Plan a visit
              </Link>
              <Link href="/about" className="btn btn-ghost">
                Who we are
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── The week, in one line ───────── */}
      <section className="bg-navy text-white">
        <div className="wrap flex flex-col gap-x-10 gap-y-4 py-6 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-9 gap-y-2">
            {services.map((s) => (
              <li key={s.id} className="flex items-baseline gap-2.5">
                <span className="label text-white/75">{s.name}</span>
                <span className="time text-xl font-semibold">{fmtTime(s.time24)}</span>
              </li>
            ))}
          </ul>
          {next && (
            <p className="text-white/85">
              Next gathering: <span className="time font-semibold text-white">{relativeDay(next.date)}</span> at{" "}
              <span className="time font-semibold text-white">{fmtTime(next.time24)}</span>
            </p>
          )}
        </div>
      </section>

      {/* ───────── Centennial invitation, prominent but no longer the homepage identity. ───────── */}
      <section className="border-b border-line bg-paper-deep">
        <div className="wrap grid items-center gap-6 py-12 md:grid-cols-[1fr_auto] md:gap-12 md:py-16">
          <div>
            <p className="label text-brick-deep"><span className="time">1927–2027</span> · Our centennial year</p>
            <h2 className="mt-3 text-3xl text-navy md:text-5xl">One hundred years on this corner.</h2>
            <p className="mt-4 max-w-2xl text-lg text-ink/85">
              Ten months of honoring our heritage, growing in faith and serving our neighbors.
            </p>
          </div>
          <Link href="/centennial" className="btn btn-navy w-fit">
            Explore our centennial
          </Link>
        </div>
      </section>

      {/* ───────── A welcome for first-time visitors ───────── */}
      <section>
        <div className="wrap py-16 md:py-20">
          <p className="label text-brick-deep">Plan a visit</p>
          <h2 className="mt-3 text-4xl text-navy md:text-5xl">There is a seat for you on Sunday.</h2>
          <div className="mt-5 grid items-start gap-6 md:grid-cols-[1.15fr_1fr] md:gap-12">
            <p className="max-w-3xl text-xl text-ink/85">
              We are a small congregation, so you will not get lost in a crowd. Come as you are, sit where you like, and stay
              as long as you want afterward.
            </p>
            <figure className="border-l-2 border-brick pl-5 md:pl-6">
              <blockquote className="font-display text-xl font-semibold leading-relaxed text-navy">
                “Sing and make music from your heart to the Lord, always giving thanks to God the Father for everything…”
              </blockquote>
              <figcaption className="label mt-3 text-brick-deep">Ephesians 5:19–20</figcaption>
            </figure>
          </div>
          <dl className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-3">
            <div>
              <dt className="font-display text-xl font-bold text-navy">We sing together</dt>
              <dd className="mt-2 text-ink/85">The singing is congregational and without instruments. You are welcome to add your voice or simply listen.</dd>
            </div>
            <div>
              <dt className="font-display text-xl font-bold text-navy">We open the Bible</dt>
              <dd className="mt-2 text-ink/85">Bring a Bible if you have one. If you do not, we will hand you one.</dd>
            </div>
            <div>
              <dt className="font-display text-xl font-bold text-navy">Children are welcome</dt>
              <dd className="mt-2 text-ink/85">There are Bible classes for children at 10:00, and they are welcome in worship with you.</dd>
            </div>
          </dl>
          <Link href="/visit" className="btn btn-navy mt-8">What to expect when you visit</Link>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep">
        <div className="wrap py-12 text-center md:py-16">
          <p className="label text-brick-deep">You don’t have to walk alone</p>
          <h2 className="mt-3 text-4xl text-navy md:text-5xl">How can we pray for you?</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg text-ink/85">Whatever you may be facing, we would welcome the opportunity to pray with you and for you. You don’t have to be a member of our congregation to ask for prayer.</p>
          <Link href="/contact#prayer" className="btn btn-navy mt-7">Submit a prayer request</Link>
          <p className="mt-5 text-lg italic text-ink/85">“Pray in the Spirit on all occasions with all kinds of prayers and requests.” — Ephesians 6:18</p>
        </div>
      </section>

      <section className="border-t border-line bg-navy text-white">
        <div className="wrap grid items-center gap-6 py-12 md:grid-cols-[1fr_auto] md:gap-12 md:py-16">
          <div><p className="label text-glass-light">Growing in Christ</p><h2 className="mt-3 text-4xl md:text-5xl">Becoming more like Jesus, together.</h2><p className="mt-4 max-w-3xl text-lg text-white/90">Explore the Scriptures at your own pace, request a guided Bible study, or find encouragement for your everyday walk with God.</p></div>
          <Link href="/grow" className="btn btn-ghost w-fit">Explore spiritual growth</Link>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep"><div className="wrap grid items-center gap-5 py-10 md:grid-cols-[1fr_auto]"><div><h2 className="label text-brick-deep">Verse of the Week</h2><figure className="mt-4 border-l-2 border-brick pl-5"><blockquote className="font-display text-2xl leading-relaxed text-navy">“{weeklyReflection.verse}”</blockquote><figcaption className="label mt-2 text-brick-deep">{weeklyReflection.reference}</figcaption></figure></div><Link href="/grow#read-and-reflect" className="btn btn-navy w-fit">Read and reflect with us</Link></div></section>

      {/* ───────── The new minister ───────── */}
      <section className="bg-paper-deep">
        <div className="wrap grid items-center gap-10 py-20 md:grid-cols-[0.85fr_1fr] md:gap-16 md:py-28">
          <div data-reveal className="border-[6px] border-white shadow-[0_18px_40px_-18px_rgba(10,43,26,0.55)]">
            <Image
              src="/photos/beadles-sterling-county-line.jpg"
              alt="Richard and Hannah Beadle in sunglasses, smiling beside the green Sterling County Line road sign"
              width={1500}
              height={2000}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="block aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <div data-reveal="1">
            <p className="label text-brick-deep">Our new {pastor.title.toLowerCase()}</p>
            <h2 className="mt-3 text-[2.5rem] text-navy md:text-6xl">Meet {pastor.name}.</h2>
            <p className="mt-6 text-xl text-ink/85">
              {pastor.first} and his family are new to Sterling City, and they would rather meet you than wait to be
              introduced. Stop by on a Sunday, call the church, or send him a note. He will write back.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/minister" className="btn btn-navy">
                Say hello to {pastor.first}
              </Link>
              <Phone className="btn btn-line text-navy" label="Call the church" fallback="Call the church" />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Their words ───────── */}
      <section className="bg-glass text-white">
        <div className="wrap py-16 text-center md:py-20" data-reveal>
          <p className="mx-auto max-w-4xl font-display text-3xl font-semibold italic leading-tight md:text-5xl">“{church.welcome}”</p>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">
            In November 2026, over 100 people joined us at the Community Thanksgiving Service, with four other local churches in Sterling City participating as well. Be encouraged by watching the service below!
          </p>
          <Link href="/sermons" className="btn btn-ghost mt-7">
            Watch the Thanksgiving service
          </Link>
        </div>
      </section>

      {/* ───────── Sermons and giving ───────── */}
      <section>
        <div className="wrap grid md:grid-cols-2">
          <div className="border-b border-line py-16 md:border-b-0 md:border-r md:pr-14 md:py-24" data-reveal>
            <p className="label text-brick-deep">Sermons</p>
            <h2 className="mt-3 text-4xl text-navy md:text-5xl">Missed a Sunday? Hear it here.</h2>
            <p className="mt-4 text-lg text-ink/85">
              Each week’s lesson goes into the archive, so you can listen again, catch up, or send it to someone who
              needs it. The 2027 lessons follow the year’s theme: {centennial.theme}.
            </p>
            <Link href="/sermons" className="btn btn-line mt-7 text-navy">
              Sermon archive
            </Link>
          </div>
          <div className="py-16 md:pl-14 md:py-24" data-reveal="1">
            <p className="label text-brick-deep">Giving</p>
            <h2 className="mt-3 text-4xl text-navy md:text-5xl">Give to the work in Sterling City.</h2>
            <p className="mt-4 text-lg text-ink/85">
              {giving.url
                ? "Give online in a minute, in person on Sunday, or by mail."
                : "Give in person on Sunday or by mail. Online giving is being set up, and this is where it will live."}
            </p>
            <Link href="/give" className="btn btn-line mt-7 text-navy">
              Ways to give
            </Link>
          </div>
        </div>
      </section>

      {/* ───────── Come Sunday ───────── */}
      <section className="border-t border-line bg-paper-deep">
        <div className="wrap grid gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-24">
          <div data-reveal>
            <p className="label text-brick-deep">Come Sunday</p>
            <h2 className="mt-3 text-4xl text-navy md:text-5xl">
              {church.streetNumber} {church.street}, at the steeple.
            </h2>
            <ul className="mt-7 divide-y divide-line border-y border-line">
              {services.map((s) => (
                <li key={s.id} className="flex items-baseline justify-between gap-4 py-3.5">
                  <span>
                    <span className="font-semibold">{s.name}</span>
                    <span className="block text-base text-navy">{s.note}</span>
                  </span>
                  <span className="time whitespace-nowrap text-xl font-semibold text-navy">{fmtTime(s.time24)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/visit" className="btn btn-navy">
                What to expect
              </Link>
              <a href={church.mapsUrl} className="btn btn-line text-navy">
                Directions
              </a>
            </div>
          </div>
          <div className="min-h-[20rem] border border-line bg-white" data-reveal="1">
            <iframe
              title={`Map to ${church.name}`}
              src={church.mapsEmbed}
              loading="lazy"
              className="h-full min-h-[20rem] w-full"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
