import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Phone from "@/components/Phone";
import { fmtTime, nextService, relativeDay } from "@/lib/schedule";
import { church, pastor, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit",
  alternates: { canonical: "/visit" },
  description: "Sunday Bible class at 10:00 am, worship at 11:00 am, Wednesday Adult Bible Study resumes January 2027 at 6:00 pm. 901 5th Street, Sterling City, Texas.",
};

export default function Visit() {
  const next = nextService();
  return (
    <>
      <PageHead label="Plan a visit" title="There is a seat for you on Sunday.">
        We are a small congregation, so you will not get lost in a crowd. Come as you are, sit where you like, and stay
        as long as you want afterward.
      </PageHead>

      <section>
        <div className="wrap grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-20">
          <div>
            <h2 className="text-4xl text-navy">When we meet</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {services.map((s) => (
                <li key={s.id} className="flex items-baseline justify-between gap-4 py-4">
                  <span>
                    <span className="text-lg font-semibold">{s.name}</span>
                    <span className="block text-muted">{s.note}</span>
                  </span>
                  <span className="time whitespace-nowrap text-2xl font-semibold text-navy">{fmtTime(s.time24)}</span>
                </li>
              ))}
            </ul>
            {next && (
              <p className="mt-5 border-l-4 border-glass bg-white/70 p-4">
                The next gathering is <span className="font-semibold">{next.title}</span>,{" "}
                <span className="time font-semibold">{relativeDay(next.date)}</span> at{" "}
                <span className="time font-semibold">{fmtTime(next.time24)}</span>.
              </p>
            )}

            <h2 className="mt-14 text-4xl text-navy">Where we are</h2>
            <address className="mt-4 text-lg not-italic">
              {church.streetNumber} {church.street}
              <br />
              {church.city}, {church.state} {church.zip}
            </address>
            <p className="mt-3 text-ink/85">
              Look for the white steeple and the tall green and blue window. There is plenty of parking, and a covered
              drive at the side door where you can let passengers out close to the entrance.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={church.mapsUrl} className="btn btn-navy">
                Get directions
              </a>
              <Phone className="btn btn-line text-navy" />
            </div>
          </div>

          <div>
            <div className="relative aspect-[3/2] border border-line">
              <Image
                src="/photos/church-building-steeple.jpg"
                alt="The church from the corner: tan brick, a steep gable with a tall strip of green and blue glass, a white steeple, and the covered drive on the right."
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="mt-6 border border-line bg-white">
              <iframe title={`Map to ${church.name}`} src={church.mapsEmbed} loading="lazy" className="h-80 w-full" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep">
        <div className="wrap py-16 md:py-20">
          <h2 className="text-4xl text-navy md:text-5xl">What a Sunday is like</h2>
          <dl className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">
            <div>
              <dt className="font-display text-2xl font-bold text-navy">We sing together</dt>
              <dd className="mt-2 text-ink/85">The singing is congregational and without instruments. You will hear every voice in the room, and you are welcome to add yours or simply listen.</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">We share the Lord’s Supper</dt>
              <dd className="mt-2 text-ink/85">Each Sunday we remember Jesus’ death and resurrection with bread and the cup. No one will single you out either way.</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">We open the Bible</dt>
              <dd className="mt-2 text-ink/85">{pastor.first} teaches plainly from Scripture. Bring a Bible if you have one. If you do not, we will hand you one.</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">Children are welcome</dt>
              <dd className="mt-2 text-ink/85">There are Bible classes for children at 10:00, and they are welcome in worship with you. A little noise does not bother us.</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">Wear what you have</dt>
              <dd className="mt-2 text-ink/85">Some people dress up and some come in jeans and boots. Either is fine.</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">Nobody will ask you for money</dt>
              <dd className="mt-2 text-ink/85">An offering is taken as part of worship for our members. As our guest, please let the plate pass.</dd>
            </div>
          </dl>
          <p className="mt-12 text-lg">
            Have a question first?{" "}
            <Link href="/contact" className="font-semibold text-brick-deep underline underline-offset-4">
              Send us a note
            </Link>{" "}
            and we will answer it.
          </p>
        </div>
      </section>
    </>
  );
}
