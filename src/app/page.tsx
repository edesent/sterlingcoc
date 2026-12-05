import Image from "next/image";
import Link from "next/link";
import FaithWindow from "@/components/FaithWindow";
import { FamilyForm } from "@/components/Forms";
import Hundred from "@/components/Hundred";
import Phone from "@/components/Phone";
import { centennialStatus } from "@/lib/centennial";
import { fmtDay, fmtTime, nextService, relativeDay } from "@/lib/schedule";
import { centennial, church, giving, months, pastor, services, servingPlaces } from "@/lib/site";

const PHOTO_ALT =
  "The Sterling City Church of Christ: a tan brick building with a steep gable, a tall strip of green and blue glass, and a white steeple, seen under bare pecan branches and a wide cloudy sky.";

export default function Home() {
  const status = centennialStatus();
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
            <p className="mt-4 max-w-xl text-lg text-white/90 on-photo md:text-xl">
              A family of believers growing together in Christ and serving the community we call home.
            </p>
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

      {/* ───────── The window ───────── */}
      <section className="overflow-hidden">
        <div className="wrap py-20 md:py-28">
          <div className="max-w-3xl" data-reveal>
            <p className="label text-brick-deep">
              The centennial year · Our theme for <span className="time">2027</span>: {centennial.theme}
            </p>
            <h2 className="mt-3 text-[2.5rem] text-navy md:text-6xl">Ten months. Ten panes of glass.</h2>
            <p className="mt-5 text-xl text-ink/85">
              You know the tall window at the front of our building. For 2027 we have drawn it with ten panes, one for
              each month from January to October. A pane lights when its month begins. When the tenth is lit, it will
              be Centennial Sunday.
            </p>
          </div>

          <div className="mt-14" data-reveal>
            <FaithWindow months={months} phase={status.phase} lit={status.lit} current={status.current} />
          </div>

          <div className="mt-16 grid gap-10 border-t border-line pt-12 md:grid-cols-3" data-reveal>
            <div>
              <h3 className="text-2xl text-navy">Where we will be serving</h3>
              <p className="mt-3 text-ink/85">
                Month by month we will be at {servingPlaces[0]}, {servingPlaces[1]} and {servingPlaces[2]}, and anywhere
                else Sterling City can use a hand.
              </p>
            </div>
            <div>
              <h3 className="text-2xl text-navy">Honoring the past</h3>
              <p className="mt-3 text-ink/85">
                The Church of Christ was organized in Sterling City in 1899. We are collecting the photographs and
                stories of the years since.
              </p>
              <Link href="/about" className="mt-3 inline-block font-semibold text-brick-deep underline underline-offset-4">
                Read our story
              </Link>
            </div>
            <div>
              <h3 className="text-2xl text-navy">Centennial Sunday</h3>
              <p className="mt-3 text-ink/85">
                <span className="time font-semibold">{fmtDay(centennial.serviceDate, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</span>
                . The last Sunday in October, and the day the whole year has been building toward.
              </p>
              <Link href="/centennial" className="mt-3 inline-block font-semibold text-brick-deep underline underline-offset-4">
                About the centennial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── One hundred families ───────── */}
      <section className="bg-navy text-white">
        <div className="wrap grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <Hundred id="glass-home" className="w-full max-w-[30rem]" />
            <h2 className="mt-2 text-[2.4rem] md:text-5xl">One hundred families.</h2>
            <p className="mt-5 max-w-xl text-xl text-white/85">
              A hundred years deserves more than a cake. During 2027 we want to find one hundred families in and around
              Sterling City and serve each of them in whatever way they need.
            </p>
            <p className="mt-6 flex items-baseline gap-3 border-t border-white/20 pt-5">
              <span className="time text-4xl font-semibold text-glass-light">{centennial.familiesServed}</span>
              <span className="text-white/80">
                of <span className="time">{centennial.familiesGoal}</span> families served
                {status.phase === "before" ? ". We begin in January." : " so far."}
              </span>
            </p>
          </div>
          <div className="bg-white/[0.07] p-6 md:p-9" data-reveal="1">
            <h3 className="text-2xl md:text-3xl">Know a family we could serve?</h3>
            <p className="mb-6 mt-2 text-white/80">A ride, a repair, groceries, a visit. Tell us and we will take it from there.</p>
            <FamilyForm />
          </div>
        </div>
      </section>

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
            In November 2026, <span className="time">120</span> people came to the community Thanksgiving service here,
            with four other denominations taking part. That is the kind of year we are praying for.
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
                    <span className="block text-sm text-navy">{s.note}</span>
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
