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
  description: "Meet Richard and Hannah Beadle, learn about Richard’s ministry, and connect with the Sterling City Church of Christ.",
};

export default function Minister() {
  const worship = services.find((s) => s.id === "worship")!;
  return (
    <>
      <PageHead label={`Our ${pastor.title.toLowerCase()}`} title={`Meet ${pastor.first} and ${pastor.wife} Beadle.`}>
        {pastor.first} and {pastor.wife}, together with their family, came to Sterling City in 2026. Richard began serving as our minister on June 7, 2026. They are grateful for the opportunity to serve alongside this congregation and to become part of the wider Sterling City community.
      </PageHead>

      <section>
        <div className="wrap grid items-start gap-10 py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-x-16 lg:gap-y-14 md:py-24">
          <div>
            <figure className="mb-12">
              <div className="border-[6px] border-white shadow-[0_18px_40px_-18px_rgba(10,43,26,0.55)]">
                <Image
                  src="/photos/richard-beadle-and-wife-portrait.jpg"
                  alt="Richard and Hannah Beadle standing together in front of a red brick wall and stained-glass windows"
                  width={2000}
                  height={1557}
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  className="block h-auto w-full"
                  priority
                />
              </div>
              <figcaption className="mt-3 text-base text-muted">{pastor.first} and {pastor.wife} Beadle.</figcaption>
            </figure>
            <div className="mb-0">
              <h2 className="text-3xl text-navy">Serving together</h2>
              <p className="mt-3 text-lg text-ink/85">Hannah shares Richard’s passion for serving God and encouraging others. Wherever they serve together, Hannah offers significant support through Bible studies, children’s ministry, hospitality and communications. Together, it is their goal to build meaningful relationships within the congregation and the wider community.</p>
            </div>

          </div>

          <div className="border border-line bg-paper-deep p-6 md:p-9">
            <div className="mb-7 grid grid-cols-[6.5rem_1fr] items-center gap-5 sm:grid-cols-[9rem_1fr]">
              <Image
                src="/photos/richard-beadle-avatar.jpg"
                alt="Richard Beadle wearing glasses and a green shirt"
                width={160}
                height={160}
                sizes="9rem"
                className="aspect-square w-full border-4 border-white object-cover object-center shadow-[0_12px_28px_-14px_rgba(10,43,26,0.6)]"
              />
              <div>
                <h2 className="text-3xl text-navy">Send {pastor.first} a note</h2>
                <p className="mt-2 text-ink/85">Have a question, a prayer request, or simply want to introduce yourself? Use the form below to get in touch with Richard.</p>
              </div>
            </div>
            <ContactForm topic={`A note for ${pastor.first}`} button={`Send to ${pastor.first}`} messageLabel="Say hello, ask a question, or arrange a visit" />
          </div>
          <div>
            <h2 className="text-4xl text-navy">Three ways to connect with the Beadles</h2>
            <ol className="mt-8 space-y-8">
              <li className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="time font-display text-4xl font-black text-brick">1</span>
                <div>
                  <h3 className="text-2xl text-navy">Come and worship with us</h3>
                  <p className="mt-1.5 text-ink/85">
                    Worship is at <span className="time font-semibold">{fmtTime(worship.time24)}</span>. Stay a few minutes afterward and
                    introduce yourself.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="time font-display text-4xl font-black text-brick">2</span>
                <div>
                  <h3 className="text-2xl text-navy">Let’s get to know each other</h3>
                  <p className="mt-1.5 text-ink/85">
                    Whether through a home visit or over a cup of coffee at his favorite local coffee shop, Richard would welcome the opportunity to get to know you, hear your story, or explore questions about faith and life together.
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="time font-display text-4xl font-black text-brick">3</span>
                <div>
                  <h3 className="text-2xl text-navy">We’re here to help</h3>
                  <p className="mt-1.5 text-ink/85">
                    <Phone className="time font-semibold text-brick-deep underline underline-offset-4" />. If you would appreciate prayer, spiritual encouragement, a hospital visit, or simply someone to talk with, please feel free to contact us.
                  </p>
                </div>
              </li>
            </ol>
          </div>
          <div>
            <div className="border-[6px] border-white shadow-[0_18px_40px_-18px_rgba(10,43,26,0.55)]">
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
          </div>
          <div className="lg:col-span-2">
            <div className="border-l-4 border-glass bg-white/70 p-6">
              <h3 className="text-2xl text-navy">Serving alongside a congregation with a rich heritage</h3>
              <p className="mt-3 text-lg text-ink/85">
                Richard and Hannah are grateful to be part of a congregation with a long history of faith and service in Sterling City. As the church approaches its centennial, they look forward to honoring its heritage, encouraging continued spiritual growth, and working alongside its members to serve the community for generations to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Richard. Taken from his own ministry page (the About page of his blog), December 2026. */}
      <section className="bg-navy text-white">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16 md:py-24">
          <div>
            <h2 className="text-4xl md:text-5xl">A Little More About Richard</h2>
            <p className="mt-4 font-display text-2xl font-semibold leading-snug md:text-3xl">
              Helping people grow into the likeness of Christ.
            </p>
            <div className="prose-church mt-8 text-lg text-white/90">
              <p>
                Richard believes that the command of Jesus to love one another is central to strengthening the church and transforming the communities in which we live.
              </p>
              <p>His ministry is focused on helping people develop a deeper relationship with God, grow into spiritual maturity, discover their God-given gifts, and use those gifts to serve others.</p>
              <p>He is particularly passionate about biblical teaching, discipleship, strengthening marriages and families, and encouraging Christians to live out their faith in their everyday relationships.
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
                  <p className="mt-1 text-lg text-white/90">{what}</p>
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
            <h2 className="text-4xl text-navy md:text-5xl">Ministry… beyond the Pulpit</h2>
            <p className="mt-5 text-lg text-ink/85">
              Through sermons, devotional reflections, articles, poetry and video messages, Richard seeks to encourage people in their relationship with God and help them apply biblical truths to everyday life.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sermons" className="btn btn-navy">
                Sermon archive
              </Link>
              <a href={pastor.blog} target="_blank" rel="noopener" className="btn btn-line text-navy">
                Read Richard’s writings
              </a>
              <Link href="/grow#mission-morning" className="btn btn-line text-navy">
                Watch Mission Morning
              </Link>
              <a href={pastor.missionMorningSpotify} target="_blank" rel="noopener" className="btn btn-line text-navy">
                Listen to Mission Morning on Spotify
              </a>
            </div>
            <p className="mt-4 text-lg text-ink/85">Mission Morning is a series of video and audio devotionals offering spiritual encouragement for everyday life. Start with Episode One of Season One.</p>
          </div>
        </div>
      </section>

      <section className="bg-paper-deep">
        <div className="wrap py-16 md:py-24">
          <h2 className="text-4xl text-navy md:text-5xl">A Little More About The Beadles</h2>
          <div className="prose-church mt-5 max-w-3xl text-lg text-ink/85">
            <p>Richard and Hannah are fun-loving and creative, and both enjoy a good evening of karaoke. They also share a love of theatre. In addition to biblical studies, Richard also has a background in theatrical performance and is trained in radio and television production; while Hannah has her degree in the sciences, a background in elementary teaching, volunteering in adult literacy, and is currently pursuing biblical studies.</p>
            <p>Richard loves sports, too, and is always happy to show off his three-point hook shot to any teenager who dares to challenge him to a game of one-on-one basketball!</p>
          </div>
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
