import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/Forms";
import PageHead from "@/components/PageHead";
import Phone from "@/components/Phone";
import { fmtTime } from "@/lib/schedule";
import { pastor, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Minister",
  alternates: { canonical: "/minister" },
  description: "Richard Beadle is the new minister of the Sterling City Church of Christ. He and his family would like to meet you.",
};

export default function Minister() {
  const worship = services.find((s) => s.id === "worship")!;
  return (
    <>
      <PageHead label={`Our ${pastor.title.toLowerCase()}`} title={`${pastor.name} is new here, and he would like to meet you.`}>
        {pastor.first}, {pastor.wife} and their children came to Sterling City in 2026. He preached his first sermon as
        our minister on June 7.
      </PageHead>

      <section>
        <div className="wrap grid gap-14 py-16 md:grid-cols-[1fr_1.05fr] md:gap-20 md:py-24">
          <div>
            <figure className="mb-12">
              <div className="border-[6px] border-white shadow-[0_18px_40px_-18px_rgba(10,43,26,0.55)]">
                <Image
                  src="/photos/richard-beadle-and-wife-portrait.jpg"
                  alt="Richard and Hannah Beadle standing together in front of a red brick wall and stained-glass windows"
                  width={2000}
                  height={1557}
                  sizes="(min-width: 768px) 44vw, 100vw"
                  className="block h-auto w-full"
                  priority
                />
              </div>
              <figcaption className="mt-3 text-base text-muted">{pastor.first} and {pastor.wife} Beadle.</figcaption>
            </figure>
            <h2 className="text-4xl text-navy">Three easy ways to meet the Beadles</h2>
            <ol className="mt-8 space-y-8">
              <li className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="time font-display text-4xl font-black text-brick">1</span>
                <div>
                  <h3 className="text-2xl text-navy">Come on a Sunday</h3>
                  <p className="mt-1.5 text-ink/85">
                    Worship is at <span className="time font-semibold">{fmtTime(worship.time24)}</span>. Stay a few minutes afterward and
                    introduce yourself.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="time font-display text-4xl font-black text-brick">2</span>
                <div>
                  <h3 className="text-2xl text-navy">Have him over, or let him buy the coffee</h3>
                  <p className="mt-1.5 text-ink/85">
                    Use the form on this page and name a day and a place that suit you.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="time font-display text-4xl font-black text-brick">3</span>
                <div>
                  <h3 className="text-2xl text-navy">Call the church</h3>
                  <p className="mt-1.5 text-ink/85">
                    <Phone className="time font-semibold text-brick-deep underline underline-offset-4" />. If you need a
                    minister today, for a hospital visit, a funeral, or just someone to talk to, call.
                  </p>
                </div>
              </li>
            </ol>

            <div className="mt-12 border-[6px] border-white shadow-[0_18px_40px_-18px_rgba(10,43,26,0.55)]">
              <Image
                src="/photos/beadle-family-overlook.jpg"
                alt="The Beadle family, Richard, Hannah and their three children, smiling together on a hilltop under a cloudy sky"
                width={2000}
                height={1500}
                sizes="(min-width: 768px) 44vw, 100vw"
                className="block h-auto w-full"
              />
            </div>
            <p className="mt-3 text-base text-muted">The Beadle family.</p>

            <div className="mt-12 border-l-4 border-glass bg-white/70 p-6">
              <h3 className="text-2xl text-navy">Why now</h3>
              <p className="mt-3 text-lg text-ink/85">
                In 2027 this church celebrates one hundred years in Sterling City. {pastor.first} would like to know
                the town he is serving before the year begins, and that starts with you.
              </p>
            </div>
          </div>

          <div className="border border-line bg-paper-deep p-6 md:p-9">
            <div className="mb-7 grid grid-cols-[6.5rem_1fr] items-center gap-5 md:grid-cols-[9rem_1fr]">
              <Image
                src="/photos/richard-beadle.jpg"
                alt="Richard Beadle in glasses, a dark jacket, white shirt and a bolo tie with a cross"
                width={1500}
                height={2000}
                sizes="9rem"
                className="aspect-[4/5] w-full border-4 border-white object-cover object-top shadow-[0_12px_28px_-14px_rgba(10,43,26,0.6)]"
              />
              <div>
                <h2 className="text-3xl text-navy">Send {pastor.first} a note</h2>
                <p className="mt-2 text-ink/85">It goes to him directly. He will write or call you back.</p>
              </div>
            </div>
            <ContactForm topic={`A note for ${pastor.first}`} button={`Send to ${pastor.first}`} messageLabel="Say hello, ask a question, or name a day for coffee" />
          </div>
        </div>
      </section>

      {/* About Richard. Taken from his own ministry page (the About page of his blog), December 2026. */}
      <section className="bg-navy text-white">
        <div className="wrap grid gap-12 py-16 md:grid-cols-[1.15fr_1fr] md:gap-20 md:py-24">
          <div>
            <p className="label text-glass-light">About {pastor.first}</p>
            <p className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[2.6rem]">
              He believes that the simple command of Christ to “Love One Another” is all we need to strengthen the
              church, and to change the world.
            </p>
            <div className="prose-church mt-8 text-lg text-white/90">
              <p>
                {pastor.first} is a minister of the gospel who is passionate about family ministry, worship,
                discipleship training, and community service and outreach. He is passionate about encouraging
                relational Christianity.
              </p>
              <p>
                He is originally from Jamaica, and is now based in Sterling City, Texas with his wife {pastor.wife},
                who is from the Caribbean island of Grenada, where {pastor.first} lived for several years.
              </p>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-label text-lg uppercase tracking-[0.1em] text-glass-light">
              <li>Preaching &amp; teaching</li>
              <li>Discipleship training</li>
              <li>Biblical counseling &amp; mentorship</li>
              <li>Community service</li>
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">Where he has served</h2>
            <ol className="mt-6 divide-y divide-white/20 border-y border-white/20">
              {[
                ["Sterling City, Texas", "Minister, Sterling City Church of Christ. Preaching, teaching, youth ministry, community service and the centennial celebrations."],
                ["Cordell, Oklahoma", "Co-minister, 4th & College Church of Christ."],
                ["Freeport, Trinidad & Tobago", "Associate minister, Carapichaima Church of Christ."],
                ["Carriacou, Grenada", "Pulpit minister and evangelist. Started a youth summer program and weekly community radio programs."],
                ["St. George’s, Grenada", "Led a mission group to replant a small congregation."],
                ["Kingstown, St. Vincent & the Grenadines", "Worship leader, song writer and Bible study leader."],
              ].map(([place, what]) => (
                <li key={place} className="py-4">
                  <p className="font-display text-xl font-bold">{place}</p>
                  <p className="mt-1 text-white/85">{what}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* His writing. The poem is his, from his blog. */}
      <section>
        <div className="wrap grid gap-12 py-16 md:grid-cols-[1fr_1.1fr] md:gap-20 md:py-24">
          <figure className="border-l-4 border-brick pl-6 md:pl-8">
            <blockquote className="font-display text-2xl font-semibold italic leading-snug text-navy md:text-3xl">
              One thing will last – the soul of man!
              <br />
              We must redeem them, if we can!
              <br />
              For if they are lost, when we have passed,
              <br />
              Then nothing we have touched will last!
            </blockquote>
            <figcaption className="mt-5 text-muted">From “These Lives”, a poem by {pastor.name}.</figcaption>
          </figure>
          <div>
            <h2 className="text-4xl text-navy md:text-5xl">{pastor.first} also writes.</h2>
            <p className="mt-5 text-lg text-ink/85">
              Articles, poetry and a psalm of thanksgiving are on his blog, and his Mission Mornings videos and poetry
              readings are on the Beadles’ YouTube channel. His Sunday sermons are in our archive.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sermons" className="btn btn-navy">
                Sermon archive
              </Link>
              <a href={pastor.blog} target="_blank" rel="noopener" className="btn btn-line text-navy">
                His blog
              </a>
              <a href={pastor.channel} target="_blank" rel="noopener" className="btn btn-line text-navy">
                Mission Mornings
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-deep">
        <div className="wrap py-16 md:py-24">
          <h2 className="text-4xl text-navy md:text-5xl">New to Sterling County, and glad to be here.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              {
                src: "/photos/beadles-sterling-county-line.jpg",
                alt: "Richard and Hannah Beadle in sunglasses, smiling beside the green Sterling County Line road sign",
              },
              {
                src: "/photos/beadle-family-brick-wall.jpg",
                alt: "The Beadle family sitting along a red brick wall below stained-glass windows",
              },
              {
                src: "/photos/richard-and-wife-hillside.jpg",
                alt: "Richard and Hannah Beadle, cheek to cheek, on a green hillside",
              },
            ].map((ph) => (
              <div key={ph.src} className="border-[6px] border-white shadow-[0_18px_40px_-18px_rgba(10,43,26,0.55)]">
                <Image src={ph.src} alt={ph.alt} width={1500} height={2000} sizes="(min-width: 640px) 30vw, 100vw" className="block aspect-[3/4] w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
