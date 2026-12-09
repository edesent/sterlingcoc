import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { centennial, church, pastor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story",
  alternates: { canonical: "/about" },
  description: "The Church of Christ was organized in Sterling City in 1899. In 2027 the congregation marks one hundred years on its corner at 5th Street.",
};

const timeline = [
  { year: "1891", text: "Sterling City becomes the seat of the new Sterling County." },
  { year: "1899", text: "The Church of Christ is organized in Sterling City." },
  { year: "About 1905", text: "The congregation puts up its first building." },
  { year: "1927", text: "The church settles on this corner of 5th Street, where it has met ever since." },
  { year: "2027", text: "One hundred years here. Ten months of serving Sterling City, and Centennial Sunday on October 31." },
];

export default function About() {
  return (
    <>
      <PageHead label="Our story" title="In Sterling City since 1899. On this corner since 1927.">
        The congregation is older than its address. In {centennial.year} we mark one hundred years at 5th Street, and we
        are still here every Sunday.
      </PageHead>

      <section>
        <div className="wrap grid gap-14 py-16 md:grid-cols-[1fr_1.1fr] md:gap-20 md:py-24">
          <div>
            <h2 className="text-4xl text-navy">A short history</h2>
            <ol className="mt-8 border-l-2 border-line">
              {timeline.map((t) => (
                <li key={t.year} className="relative pb-8 pl-7 last:pb-0">
                  <span className="absolute -left-[7px] top-2 h-3 w-3 bg-brick" aria-hidden="true" />
                  <p className="time text-xl font-semibold text-navy">{t.year}</p>
                  <p className="mt-1 text-ink/85">{t.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 border-l-4 border-glass bg-white/70 p-5">
              <h3 className="text-2xl text-navy">Help us tell our story</h3>
              <p className="mt-3 text-ink/85">Our story lives in the memories of generations. As we prepare for the Centennial, we invite current and former members, friends and neighbors to share memories of worship, fellowship, baptisms, weddings, gospel meetings and service. If you have historical photographs or documents, please tell us about them too.</p>
              <Link href="/contact" className="btn btn-navy mt-5">Share a Memory</Link>
            </div>
          </div>

          <div className="prose-church text-lg text-ink/90">
            <h2 className="text-4xl text-navy">Who we are</h2>
            <p className="mt-6 font-display text-2xl font-semibold italic text-navy">“{church.welcome}”</p>
            <p className="mt-6">
              At Sterling City Church of Christ, we are a family of believers seeking to honor God in the way we
              worship, the way we live, and the way we love others.
            </p>
            <p>
              We are a small congregation with deep roots in the Sterling City community. We value the blessings of
              small-town life — knowing one another, sharing in each other’s joys, walking alongside one another
              through life’s challenges, and caring for our neighbors.
            </p>
            <figure className="my-7 max-w-xl border-l-2 border-brick pl-5 md:pl-6">
              <blockquote className="font-display text-xl font-semibold leading-relaxed text-navy">“Be completely humble and gentle; be patient, bearing with one another in love. Make every effort to keep the unity of the Spirit through the bond of peace.”</blockquote>
              <figcaption className="label mt-2 text-brick-deep">Ephesians 4:2–3</figcaption>
            </figure>
            <p>
              We believe that following Jesus is a lifelong journey of faith, discovery, growth and transformation.
              We are not a community of people who have everything figured out, but a community committed to growing
              together, becoming more like Jesus, and helping one another along the way.
            </p>
            <figure className="my-7 max-w-xl border-l-2 border-brick pl-5 md:pl-6">
              <blockquote className="font-display text-xl font-semibold leading-relaxed text-navy">“…the whole body… grows and builds itself up in love, as each part does its work.”</blockquote>
              <figcaption className="label mt-2 text-brick-deep">Ephesians 4:16</figcaption>
            </figure>
            <p>
              As a congregation within the Churches of Christ, we value our heritage of seeking to be simply
              Christians, with the Bible as our guide for faith, worship and daily living. We are an independent,
              locally governed congregation seeking to live out the faith, love and unity we see in the New Testament
              church.
            </p>
            <figure className="my-7 max-w-xl border-l-2 border-brick pl-5 md:pl-6">
              <blockquote className="font-display text-xl font-semibold leading-relaxed text-navy">“There is one body and one Spirit, just as you were called to one hope when you were called; one Lord, one faith, one baptism; one God and Father of all…”</blockquote>
              <figcaption className="label mt-2 text-brick-deep">Ephesians 4:4–6</figcaption>
            </figure>
            <p>
              As we approach a century of worship and service at our present location in Sterling City, we are
              grateful for the faithfulness of those who have gone before us. We look forward with faith and
              expectation to what God can continue to accomplish in us and through us, for generations to come.
            </p>
            <p>
              Whether you have been following Jesus for many years, are rediscovering your faith, or are simply
              beginning to explore who God is, there is a place for you to join us on this journey.
            </p>
            <p className="font-display text-2xl font-semibold italic text-navy">You are welcome here.</p>
            <p>
              {pastor.name} recently came to us as our {pastor.title.toLowerCase()}.{" "}
              <Link href="/minister" className="font-semibold text-brick-deep underline underline-offset-4">
                Meet him here
              </Link>
              .
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/centennial" className="btn btn-brick">
                The centennial year
              </Link>
              <Link href="/visit" className="btn btn-line text-navy">
                Plan a visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
