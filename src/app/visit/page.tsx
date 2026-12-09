import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Phone from "@/components/Phone";
import { fmtTime, nextService, relativeDay } from "@/lib/schedule";
import { church, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit",
  alternates: { canonical: "/visit" },
  description: "Sunday Bible class at 10:00 am, worship at 11:00 am, Wednesday Adult Bible Study resumes January 2027 at 6:00 pm. 901 5th Street, Sterling City, Texas.",
};

export default function Visit() {
  const next = nextService();
  return (
    <>
      <section className="border-b border-line bg-paper-deep">
        <div className="wrap py-14 md:py-20">
          <p className="label text-brick-deep">Plan a visit</p>
          <h1 className="mt-3 max-w-4xl text-[2.6rem] text-navy md:text-6xl">There is a seat for you on Sunday.</h1>
          <p className="mt-5 max-w-2xl text-xl text-ink/85">
            We are a small congregation, so you will not get lost in a crowd. Come as you are, sit where you like, and stay
            as long as you want afterward.
          </p>
          <figure className="mt-8 max-w-2xl border-l-2 border-brick pl-5 md:pl-6">
            <blockquote className="font-display text-xl font-semibold leading-relaxed text-navy">
              “But now in Christ Jesus you who once were far away have been brought near by the blood of Christ.”
            </blockquote>
            <figcaption className="label mt-3 text-brick-deep">Ephesians 2:13</figcaption>
          </figure>
        </div>
      </section>

      <section>
        <div className="wrap grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-20">
          <div>
            <h2 className="text-4xl text-navy">When we meet</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {services.map((s) => (
                <li key={s.id} className="flex items-baseline justify-between gap-4 py-4">
                  <span>
                    <span className="text-lg font-semibold">{s.name}</span>
                    <span className="block text-navy">{s.note}</span>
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
          <figure className="mt-6 max-w-3xl border-l-2 border-brick pl-5 md:pl-6">
            <blockquote className="font-display text-xl font-semibold leading-relaxed text-navy md:text-2xl">
              “In him and through faith in him we may approach God with freedom and confidence.”
            </blockquote>
            <figcaption className="label mt-3 text-brick-deep">Ephesians 3:12</figcaption>
          </figure>
          <dl className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">
            <div>
              <dt className="font-display text-2xl font-bold text-navy">We sing together</dt>
              <dd className="mt-2 text-ink/85">We worship God through congregational singing, encouraging one another as we lift our voices together in praise. Our singing is a cappella (without musical instruments), and you are welcome to join in or simply listen.</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">We share the Lord’s Supper</dt>
              <dd className="mt-2 text-ink/85">Each Sunday, we gather around the Lord’s Table to remember the sacrifice of Jesus Christ, celebrate the hope we have through his resurrection, and reflect on the love that unites us as his people. This is a meaningful part of our worship together.</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">We open the Bible</dt>
              <dd className="mt-2 text-ink/85">We believe the Scriptures help us know God, understand his will for our lives, and grow into the likeness of Jesus. Through Bible study and preaching, we explore how God’s Word speaks to our everyday lives. Bring your Bible if you have one, or we will be happy to provide one.</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">We pray together</dt>
              <dd className="mt-2 text-ink/85">Prayer is an important part of our life together. We give thanks to God, seek his guidance, and bring before him the needs of our congregation, our community and others. If there is something weighing on your heart, we would welcome the opportunity to pray with you. <Link href="/contact#prayer" className="mt-2 block font-semibold text-brick-deep underline underline-offset-4">Request prayer</Link></dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">We give with grateful hearts</dt>
              <dd className="mt-2 text-ink/85">Giving is an expression of our gratitude to God and helps support the work of the church and our service to others. An offering is collected during worship, but as our guest, please feel no obligation to contribute.</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">Children are welcome</dt>
              <dd className="mt-2 text-ink/85">Children are a precious part of our church family. We offer Bible classes for children at 10:00 a.m., and we welcome them to participate in worship alongside their families. We are grateful for the opportunity to help another generation discover the love of God.</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">Come as you are</dt>
              <dd className="mt-2 text-ink/85">Whether you prefer to dress up or feel more comfortable in jeans and boots, you are welcome here. What matters to us is not what you wear, but the opportunity to worship God and get to know you.</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-navy">We enjoy being together</dt>
              <dd className="mt-2 text-ink/85">Our time together extends beyond the worship service. We enjoy getting to know one another, sharing our lives, and encouraging one another in our walk with God. We also share a fellowship meal together on the 1st Sunday of every month. We would love for you to stay a little while after worship and give us the opportunity to get to know you.</dd>
            </div>
          </dl>
          <p className="mt-12 text-lg">
            Have a question before visiting? We would love to hear from you.{" "}
            <Link href="/contact" className="font-semibold text-brick-deep underline underline-offset-4">
              Send us a note
            </Link>{" "}
            and we will be happy to help.
          </p>
        </div>
      </section>
    </>
  );
}
