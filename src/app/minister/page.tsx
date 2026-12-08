import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/Forms";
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
      <section className="border-b border-line bg-paper-deep">
        <div className="wrap py-14 md:py-20">
          <p className="label text-brick-deep">{`Our ${pastor.title.toLowerCase()}`}</p>
          <h1 className="mt-3 text-balance text-[2.6rem] text-navy md:text-6xl">{`Meet ${pastor.first} and ${pastor.wife} Beadle.`}</h1>
          <p className="mt-5 max-w-5xl text-xl text-ink/85">
        {pastor.first} and {pastor.wife}, together with their family, came to Sterling City in 2026. Richard began serving as our minister on June 7, 2026. They are grateful for the opportunity to serve alongside this congregation and to become part of the wider Sterling City community.
      </p>
        </div>
      </section>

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
              <p className="mt-4 text-lg text-ink/85">Originally from Jamaica and Grenada respectively, Richard and Hannah are grateful to be making Sterling City their home.</p>

            </div>

          </div>

          <div className="border border-line bg-paper-deep p-6 md:p-9">
            <div className="mb-7 grid grid-cols-[5rem_1fr] items-center gap-4 sm:grid-cols-[6rem_1fr] xl:grid-cols-[9rem_1fr]">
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
            <figure className="mx-auto mt-8 w-1/2 max-w-48">
              <div className="border-[6px] border-white shadow-[0_18px_40px_-18px_rgba(10,43,26,0.55)]">
                <Image src="/photos/richard-and-wife-hillside.jpg" alt="Richard and Hannah together on a green hillside" width={1500} height={2000} sizes="(min-width: 1024px) 192px, 45vw" className="block h-auto w-full" />
              </div>
            </figure>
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
            <div className="mt-6">
              <p className="mt-4 text-lg text-ink/85">They are both fun-loving and creative, sharing a love of theatre and enjoying a good evening of karaoke. Hannah has a background in education and the sciences and is currently pursuing biblical studies. Richard enjoys writing, creative expression and sports — and is always happy to show off his three-point hook shot to any teenager who dares to challenge him to a game of one-on-one basketball!</p>
              <p className="mt-4 text-ink/85">For those interested in learning a little more about Richard’s background and personal writings, you are welcome to <a href={pastor.blog} target="_blank" rel="noopener" className="font-semibold text-brick-deep underline underline-offset-4">visit his personal blog</a>.</p>
            </div>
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

    </>
  );
}
