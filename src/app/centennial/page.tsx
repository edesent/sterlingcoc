import type { Metadata } from "next";
import Link from "next/link";
import FaithWindow from "@/components/FaithWindow";
import { FamilyForm } from "@/components/Forms";
import Hundred from "@/components/Hundred";
import ThanksgivingSlideshow from "@/components/ThanksgivingSlideshow";
import { centennialStatus } from "@/lib/centennial";
import { fmtDay } from "@/lib/schedule";
import { centennial, months, servingPlaces } from "@/lib/site";

export const metadata: Metadata = {
  title: "100 Years",
  alternates: { canonical: "/centennial" },
  description: "In 2027 the Sterling City Church of Christ marks one hundred years on this corner with ten months of serving Sterling City, ending on Centennial Sunday, October 31, 2027.",
};

export default function Centennial() {
  const themes = [["Remember","What has God done among us? Rediscovering our heritage and remembering God's faithfulness."],["Give Thanks","What do we have to be thankful for? Honoring those who have served before us."],["Learn","How can we grow in our understanding of God? Deepening our knowledge of Scripture."],["Pray","Who and what should we be praying for? Praying for one another and our community."],["Serve","How can we better love our neighbors? Finding practical opportunities to serve."],["Invite","Who could we welcome into our lives? Building relationships and extending invitations."],["Renew","What might God want to renew in us? Renewing our commitment to Christ."],["Dream","What could God accomplish through us? Exploring possibilities for our congregation and community."],["Commit","What kind of church do we want to become? Preparing for our second century of ministry."],["Celebrate & Send","How will we carry this heritage forward? Celebrating God's faithfulness and looking ahead with faith."]];
  const journey = months.map((month, i) => ({ ...month, focus: themes[i][0], detail: themes[i][1] }));
  const status = centennialStatus();
  const serviceDay = fmtDay(centennial.serviceDate, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const over = status.daysToService < 0;

  return (
    <>
      <section className="border-b border-line bg-paper-deep">
        <div className="wrap grid items-center gap-8 py-14 md:grid-cols-[1.1fr_1fr] md:py-20">
          <div>
            <p className="label text-brick-deep">
              <span className="time">1927</span> to <span className="time">2027</span> · {centennial.theme}
            </p>
            <h1 className="mt-3 text-[2.7rem] text-navy md:text-6xl">A century here. A year of giving it away.</h1>
            <p className="mt-5 max-w-xl text-xl text-ink/85">
              We could mark one hundred years with a single afternoon. Instead we are taking ten months, January to
              October, to celebrate and honor the past, plan for the future, and serve the town that has been our home.
            </p>
          </div>
          <Hundred id="glass-centennial" className="w-full max-w-[32rem] md:justify-self-end" />
        </div>
      </section>

      <section>
        <div className="wrap grid items-start gap-8 py-16 md:grid-cols-2 md:gap-12 md:py-20">
          <div>
            <p className="label text-brick-deep">November 2026</p>
            <h2 className="mt-3 text-4xl text-navy md:text-5xl">Building on What God Is Already Doing</h2>
            <p className="mt-4 text-lg text-ink/85">As we prepare for our Centennial year, we are encouraged by what we have already experienced together. Our congregation worked together to improve our facilities and welcome more than 100 people to our Community Thanksgiving Service and fellowship meal, with four churches participating.</p>
            <p className="mt-4 text-lg text-ink/85">We are grateful for the opportunity to serve our neighbors and look forward with faith to what lies ahead.</p>
          </div>
          <div className="border border-line bg-paper-deep p-5 text-center md:p-7">
            <p className="label text-brick-deep">Community Thanksgiving · November 2026</p>
            <h3 className="mt-3 text-2xl text-navy md:text-3xl">A Glimpse of What God Can Accomplish Through Us</h3>
            <div className="my-4 grid grid-cols-2 divide-x divide-line border-y border-line py-4">
              <div className="px-2">
                <p className="time text-4xl font-semibold text-navy md:text-5xl">100+</p>
                <p className="mt-2 text-lg text-ink/85">People welcomed</p>
              </div>
              <div className="px-2">
                <p className="time text-4xl font-semibold text-navy md:text-5xl">4</p>
                <p className="mt-2 text-lg text-ink/85">Churches participating</p>
              </div>
            </div>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mx-auto h-8 w-8 text-brick-deep"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 0 0 0-7.8Z"/></svg>
            <p className="mt-3 font-display text-xl text-navy">One Community. A Shared Thanksgiving.</p>
            <blockquote className="mt-3 text-lg italic text-ink/85">
              <p>“To him who is able to do immeasurably more than all we ask or imagine…”</p>
              <cite className="mt-2 block text-base not-italic text-brick-deep">Ephesians 3:20</cite>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap py-16 md:py-20">
          <p className="label text-brick-deep">Photos · November 2026</p>
          <h2 className="mt-3 text-4xl text-navy md:text-5xl">A Glimpse of the Evening</h2>
          <div className="mt-8 max-w-3xl">
            <ThanksgivingSlideshow />
          </div>
        </div>
      </section>

      <section>
        <div className="wrap py-16 md:py-24">
          <div className="max-w-3xl">
            <h2 className="text-4xl text-navy md:text-5xl">Ten months. Ten panes of glass.</h2>
            <p className="mt-4 text-lg text-ink/85">
              You know the tall window at the front of our building. For 2027 we have drawn it with ten panes, one for each month from January to October. Each lights as its month begins. Choose a pane to explore a proposed spiritual emphasis for that month. We will shape the details together as the year unfolds. When the tenth is lit, it will be Centennial Sunday.
            </p>
          </div>
          <div className="mt-12">
            <FaithWindow months={journey} phase={status.phase} lit={status.lit} current={status.current} />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap grid gap-8 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="label text-brick-deep">Our 2027 preaching journey</p>
            <h2 className="mt-3 text-4xl text-navy md:text-5xl">Faithful and Faith-Filled</h2>
            <p className="mt-3 font-display text-2xl text-navy">A Journey Through Hebrews 11</p>
          </div>
          <div className="text-lg text-ink/85">
            <p>Throughout our Centennial journey, we will explore the lives of men and women who trusted God, discovering what it means to live faithfully because we serve a faithful God.</p>
            <p className="mt-4">Beginning January 3 and culminating on Centennial Sunday with Hebrews 12:1–3, we will reflect on our own calling to run with perseverance the race marked out for us.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper-deep">
        <div className="wrap grid gap-12 py-16 md:grid-cols-3 md:py-20">
          {servingPlaces.map((place, i) => (
            <div key={place} data-reveal={i}>
              <p className="label text-brick-deep">Serving</p>
              <h3 className="mt-2 text-3xl capitalize text-navy">{place.replace(/^the /, "The ")}</h3>
              <p className="mt-3 text-ink/85">
                {i === 0 && "Our teachers, coaches and students carry a lot. Through the year we will be looking for practical ways to lighten it."}
                {i === 1 && "A visit and a familiar hymn matter more than most people know. We will be there regularly, not once."}
                {i === 2 && "The people who built this town are still here. We want to spend time with them, and to listen."}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <h2 className="text-4xl md:text-5xl">One hundred families</h2>
            <p className="mt-5 max-w-xl text-xl text-white/85">
              During 2027, we hope to identify and serve one hundred families in and around Sterling City,
              offering practical expressions of Christ's love according to their needs and our ability to help.
            </p>
            <p className="mt-8 flex items-baseline gap-3 border-t border-white/20 pt-6">
              <span className="time shrink-0 text-4xl font-semibold text-glass-light md:text-5xl">{centennial.familiesServed}</span>
              <span className="min-w-0 text-lg text-white/80">
                of <span className="time">{centennial.familiesGoal}</span> families served
                {status.phase === "before" ? ". We begin in January." : " so far."}
              </span>
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20" role="progressbar" aria-label="Families served" aria-valuemin={0} aria-valuemax={centennial.familiesGoal} aria-valuenow={Math.min(centennial.familiesServed, centennial.familiesGoal)}>
              <div className="h-full rounded-full bg-glass-light" style={{ width: `${Math.min(100, Math.max(0, centennial.familiesServed / centennial.familiesGoal * 100))}%` }} />
            </div>
            <blockquote className="mt-8 border-l border-white/30 pl-5 text-white/85">
              <p className="font-display text-xl italic">Love your neighbor as yourself.</p>
              <cite className="mt-2 block text-sm not-italic text-white/80">Mark 12:31</cite>
            </blockquote>
          </div>
          <div className="bg-white/[0.07] p-6 md:p-9" data-reveal="1">
            <h3 className="text-2xl md:text-3xl">Know a family we could serve?</h3>
            <p className="mb-6 mt-2 text-white/80">A ride, a repair, groceries, a visit. Tell us and we will take it from there.</p>
            <FamilyForm />
          </div>
        </div>
      </section>

      <section>
        <div className="wrap grid gap-10 py-16 md:grid-cols-[1fr_1.2fr] md:gap-16 md:py-24">
          <div data-reveal>
            <p className="label text-brick-deep">The day itself</p>
            <h2 className="mt-3 text-4xl text-navy md:text-6xl">Centennial Sunday</h2>
          </div>
          <div data-reveal="1">
            <p className="time text-2xl font-semibold text-navy">{serviceDay}</p>
            {!over && status.daysToService > 0 && (
              <p className="mt-1 text-muted">
                <span className="time">{status.daysToService}</span> days from today
              </p>
            )}
            <p className="mt-5 text-lg text-ink/85">
              On the last Sunday in October the year comes home. We will worship together, remember the people who kept
              this congregation going for a hundred years, and thank God for what comes next. If you ever worshiped
              here, or your parents or grandparents did, this day is yours too.
            </p>
            <p className="mt-4 text-lg text-ink/85">
              The Church of Christ was organized in Sterling City in 1899. Every generation has contributed to our story. Whether you are a current or former member, a friend or a neighbor, we would love to hear your memories and learn about photographs, bulletins or other historical materials you may have.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-navy">Share a memory</Link>
              <Link href="/about" className="btn btn-line text-navy">Read our story</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
