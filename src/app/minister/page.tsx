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
              <h2 className="text-3xl text-navy">A Little More About the Beadles</h2>
              <p className="mt-3 text-lg text-ink/85">Richard and Hannah are fun-loving and creative, and both enjoy a good evening of karaoke. They also share a love of theatre. In addition to biblical studies, Richard also has a background in theatrical performance and is trained in radio and television production; while Hannah has her degree in the sciences, a background in elementary teaching, volunteering in adult literacy, and is currently pursuing biblical studies.</p>
              <p className="mt-4 text-lg text-ink/85">Richard loves sports, too, and is always happy to show off his three-point hook shot to any teenager who dares to challenge him to a game of one-on-one basketball!</p>
              <p className="mt-4 text-ink/85">For those interested in learning a little more about Richard’s background and personal writings, you are welcome to <a href={pastor.blog} target="_blank" rel="noopener" className="font-semibold text-brick-deep underline underline-offset-4">visit his personal blog</a>.</p>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
