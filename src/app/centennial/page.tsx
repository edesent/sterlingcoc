import type { Metadata } from "next";
import Link from "next/link";
import FaithWindow from "@/components/FaithWindow";
import { FamilyForm } from "@/components/Forms";
import Hundred from "@/components/Hundred";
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
        <div className="wrap grid items-center gap-8 py-14 text-center md:grid-cols-[1.1fr_1fr] md:py-20 md:text-left">
          <div>
            <p className="label text-brick-deep">Sterling City Church of Christ · 1927–2027</p>
            <h1 className="mt-3 text-[2.7rem] text-navy md:text-6xl">Throughout All Generations</h1>
            <p className="mt-5 font-display text-2xl text-navy">Celebrating God’s faithfulness. Living faithfully. Looking forward in faith.</p>
            <p className="mx-auto mt-5 max-w-xl text-xl md:mx-0 text-ink/85">
              One hundred years on this corner. An enduring calling to glorify God and love our neighbors.
            </p>
          </div>
          <Hundred id="glass-centennial" className="mx-auto w-full max-w-[32rem] md:mx-0 md:justify-self-end" />
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="wrap py-10 text-center md:py-14">
          <p className="mx-auto max-w-4xl font-display text-2xl italic md:text-3xl">“Now to him who is able to do immeasurably more than all we ask or imagine, according to his power that is at work within us, to him be glory in the church and in Christ Jesus <strong className="my-3 block text-3xl font-semibold not-italic text-glass-light md:text-5xl">throughout all generations,</strong> for ever and ever! Amen.”</p>
          <p className="mt-3 text-glass-light">Ephesians 3:20–21 (NIV)</p>
        </div>
      </section>

      <section className="bg-paper-deep">
        <div className="wrap py-16 text-center md:py-16">
          <p className="label text-brick-deep">Growing in Faith · Our Centennial Journey</p>
          <h2 className="mx-auto mt-4 max-w-4xl text-5xl text-navy md:text-5xl lg:text-6xl">Faithful <span className="font-display italic text-brick-deep">and</span> <span className="whitespace-nowrap">Faith-Filled</span></h2>
          <p className="mt-4 font-display text-2xl text-navy md:text-3xl">A Journey Through Hebrews 11</p>
          <p className="mx-auto mt-6 max-w-3xl text-xl text-ink/85">This year, our sermons will explore powerful narratives of the men and women who walked the pages of scripture by faith before us, as we consider what it means to live faithfully in our time.</p>
          <p className="label mt-7 text-brick-deep">JANUARY – OCTOBER 2027</p>
          <p className="mx-auto mt-5 max-w-2xl border-t border-line pt-5 text-lg text-ink/85"><span className="block text-center">From the witnesses of Hebrews 11,</span><span className="block text-center">to our own calling to <strong><em>“run with perseverance”</em></strong> in Hebrews 12:1–3.</span></p>
          <Link href="/sermons" className="btn btn-navy mt-7">Explore our sermons</Link>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap py-16 md:py-16">
          <div className="max-w-3xl md:mx-auto md:text-center">
            <h2 className="text-center text-[2.75rem] text-navy md:text-5xl"><span className="block">Ten months...</span><span className="block">Ten Panes of glass.</span></h2>
            <p className="mt-4 text-lg text-ink/85">
              The tall stained-glass window at the front of our church building has become a symbol of our centennial journey. For 2027, we have reimagined it with ten panes, one for each month from January to October. Each lights as its month begins. Choose a pane or month to explore a proposed spiritual emphasis for that month. We will shape the details together as the year unfolds. When the tenth is lit, it will be Centennial Sunday.
            </p>
          </div>
          <div className="mt-8">
            <FaithWindow months={journey} phase={status.phase} lit={status.lit} current={status.current} />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-navy text-white">
        <div className="wrap pt-14 md:pt-16">
          <p className="label text-glass-light">Serving in Love · Our Faith in Action</p>
          <h2 className="mt-3 text-4xl text-white md:text-5xl">A century here. A year of giving it away.</h2>
          <p className="mt-5 max-w-3xl text-xl text-white/85">From January to October, we are celebrating our heritage by serving the community that has been our home.</p>
        </div>
        <div className="wrap grid gap-12 py-12 md:py-14 lg:grid-cols-2 lg:gap-20">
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
            <blockquote className="mt-8 border-l-2 border-brick pl-5 text-white/85">
              <p className="font-display text-xl italic">“For we are God’s handiwork, created in Christ Jesus to do good works, which God prepared in advance for us to do.”</p>
              <cite className="mt-2 block text-sm not-italic text-white/80">Ephesians 2:10 (NIV)</cite>
            </blockquote>
          </div>
          <div className="bg-white/[0.07] p-6 md:p-9" data-reveal="1">
            <h3 className="text-2xl md:text-3xl">Know a family we could serve?</h3>
            <p className="mb-6 mt-2 text-white/80">A ride, a repair, groceries, a visit. Tell us and we will take it from there.</p>
            <FamilyForm />
          </div>
        </div>
        <div className="wrap grid gap-8 border-t border-white/20 py-12 md:grid-cols-3 md:py-14">
          {servingPlaces.map((place, i) => (
            <div key={place} data-reveal={i}>
              <p className="label text-glass-light">Serving</p>
              <h3 className="mt-2 text-3xl capitalize text-white">{place.replace(/^the /, "The ")}</h3>
              <p className="mt-3 text-white/85">
                {i === 0 && "Our teachers, coaches and students carry a lot. Through the year we will be looking for practical ways to lighten it."}
                {i === 1 && "A visit and a familiar hymn matter more than most people know. We will be there regularly, not once."}
                {i === 2 && "The people who built this town are still here. We want to spend time with them, and to listen."}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="wrap grid gap-10 py-16 md:grid-cols-[1fr_1.2fr] md:gap-16 md:py-24">
          <div data-reveal>
            <p className="label text-brick-deep">Celebrating God’s Faithfulness · Our Shared Heritage</p>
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
