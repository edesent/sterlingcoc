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
        {pastor.first} and {pastor.wife}, together with their family, came to Sterling City in 2026. Richard began serving as our minister on June 7, 2026. They are grateful for the opportunity to serve together alongside this congregation and to become part of the wider Sterling City community.
      </p>
          <figure className="mt-7 max-w-3xl border-l-2 border-brick pl-5 md:pl-6">
            <blockquote className="font-display text-xl font-semibold leading-relaxed text-navy">“…to equip his people for works of service, so that the body of Christ may be built up.”</blockquote>
            <figcaption className="label mt-2 text-brick-deep">Ephesians 4:12</figcaption>
          </figure>
        </div>
      </section>

      <section>
        <div className="wrap grid items-start gap-10 py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-x-16 lg:gap-y-14 md:py-24">
          <div>
            <figure className="mb-12">
              <div className="border-[6px] border-white shadow-[0_18px_40px_-18px_rgba(10,43,26,0.55)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/photos/IMG_3103.jpeg"
                    alt="Richard and Hannah Beadle embracing outdoors beneath a white architectural canopy"
                    fill
                    sizes="(min-width: 1024px) 44vw, 100vw"
                    className="object-cover object-[50%_39%] scale-[1.65] origin-[50%_50%]"
                    priority
                  />
                </div>
              </div>
              <figcaption className="mt-3 text-base text-muted">{pastor.first} and {pastor.wife} Beadle.</figcaption>
            </figure>
            <div className="mb-0 flow-root">
              <h2 className="text-3xl text-navy">A Little More About the Beadles</h2>
              <figure className="mx-auto mt-3 mb-4 w-[65%] max-w-[15rem] sm:float-right sm:ml-5 sm:mr-0 sm:mb-3 sm:w-[46%]">
                <div className="relative aspect-[3/4] overflow-hidden border-4 border-white shadow-sm">
                  <Image src="/photos/beadles-sterling-county-line.jpg" alt="Richard and Hannah beside the Sterling County sign" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 65vw" className="object-cover" />
                </div>
              </figure>
              <p className="mt-3 text-lg text-ink/85">Richard and Hannah are fun-loving and creative, and both enjoy a good evening of karaoke. They also share a love of theatre. In addition to biblical studies, Richard also has a background in theatrical performance and is trained in radio and television production; while Hannah has her degree in the sciences, a background in elementary teaching, volunteering in adult literacy, and is currently pursuing biblical studies.</p>
              <p className="mt-4 text-lg text-ink/85">Richard loves sports, too, and is always happy to show off his three-point hook shot to any teenager who dares to challenge him to a game of one-on-one basketball!</p>
              <p className="mt-4 text-ink/85">For those interested in learning a little more about Richard’s background and personal writings, you are welcome to <a href={pastor.blog} target="_blank" rel="noopener" className="font-semibold text-brick-deep underline underline-offset-4">visit his personal blog</a>.</p>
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
            <figure className="mt-5 max-w-xl border-l-2 border-brick pl-5">
              <blockquote className="font-display text-lg font-semibold leading-relaxed text-navy">“I became a servant of this gospel by the gift of God’s grace given me through the working of his power.”</blockquote>
              <figcaption className="label mt-2 text-brick-deep">Ephesians 3:7</figcaption>
            </figure>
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
                    Whether through a home visit or over a cup of coffee <a href="https://www.facebook.com/profile.php?id=61591982366398" target="_blank" rel="noopener noreferrer" className="font-semibold text-brick-deep underline underline-offset-4">at his favorite local coffee shop</a>, Richard would welcome the opportunity to get to know you, hear your story, or explore questions about faith and life together.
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
        </div>
      </section>

    </>
  );
}
