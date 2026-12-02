import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/Forms";
import PageHead from "@/components/PageHead";
import Phone from "@/components/Phone";
import { fmtTime } from "@/lib/schedule";
import { pastor, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Minister",
  description: "Richard Beadle is the new minister of the Sterling City Church of Christ. He and his family would like to meet you.",
};

export default function Minister() {
  const worship = services.find((s) => s.id === "worship")!;
  return (
    <>
      <PageHead label={`Our ${pastor.title.toLowerCase()}`} title={`${pastor.name} is new here, and he would like to meet you.`}>
        {pastor.first} and his family have just made Sterling City home. They are still learning names and roads, and
        they would be glad of your help.
      </PageHead>

      <section>
        <div className="wrap grid gap-14 py-16 md:grid-cols-[1fr_1.05fr] md:gap-20 md:py-24">
          <div>
            <figure className="mb-12">
              <div className="border-[6px] border-white shadow-[0_18px_40px_-18px_rgba(10,43,26,0.55)]">
                <Image
                  src="/photos/richard-beadle-and-wife-portrait.jpg"
                  alt="Richard Beadle and his wife standing together in front of a red brick wall and stained-glass windows"
                  width={2000}
                  height={1557}
                  sizes="(min-width: 768px) 44vw, 100vw"
                  className="block h-auto w-full"
                  priority
                />
              </div>
              <figcaption className="mt-3 text-base text-muted">{pastor.first} and his wife.</figcaption>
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
                alt="The Beadle family, Richard, his wife and their three children, smiling together on a hilltop under a cloudy sky"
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

      <section className="bg-paper-deep">
        <div className="wrap py-16 md:py-24">
          <h2 className="text-4xl text-navy md:text-5xl">New to Sterling County, and glad to be here.</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              {
                src: "/photos/beadles-sterling-county-line.jpg",
                alt: "Richard Beadle and his wife in sunglasses, smiling beside the green Sterling County Line road sign",
              },
              {
                src: "/photos/beadle-family-brick-wall.jpg",
                alt: "The Beadle family sitting along a red brick wall below stained-glass windows",
              },
              {
                src: "/photos/richard-and-wife-hillside.jpg",
                alt: "Richard Beadle and his wife, cheek to cheek, on a green hillside",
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
