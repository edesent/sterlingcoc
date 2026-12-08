import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { church, pastor } from "@/lib/site";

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

const gallery = [
  { label: "Sharing life together", src: "/photos/preview-sharing-life.jpeg", placeholder: false },
  { label: "Friendship across generations", src: "/photos/preview-friendship.jpeg", placeholder: false },
  { label: "Growing together", src: "/photos/preview-growing.jpeg", placeholder: false },
  { label: "Serving our neighbors", src: "/photos/preview-serving.jpeg", placeholder: false },
  { label: "Worshipping together", src: "/photos/preview-worship.jpeg", placeholder: false },
  { label: "A place to belong", src: "/photos/preview-belonging.jpeg", placeholder: false },
];

export default function About() {
  return (
    <>
      <PageHead label="Our story" title="A family of faith. A place to belong.">
        Rooted in the Sterling City community, growing together in Christ, and seeking to honor God and love our neighbors.
      </PageHead>
      <section>
        <div className="wrap grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-20">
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
            <p>
              We believe that following Jesus is a lifelong journey of faith, discovery, growth and transformation.
              We are not a community of people who have everything figured out, but a community committed to growing
              together, becoming more like Jesus, and helping one another along the way.
            </p>
            <p>
              As a congregation within the Churches of Christ, we value our heritage of seeking to be simply
              Christians, with the Bible as our guide for faith, worship and daily living. We are an independent,
              locally governed congregation seeking to live out the faith, love and unity we see in the New Testament
              church.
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
            
            <Link href="/visit" className="btn btn-line mt-6 text-navy">Plan a visit</Link>
          </div>
          <div>
            <h2 className="text-4xl text-navy">Life Together</h2>
            <p className="mt-4 text-lg text-ink/85">A glimpse of the relationships, shared experiences and everyday moments that make up our life as a church family.</p>
            <p className="mt-4 border-l-4 border-brick pl-4 text-sm text-ink/85">Preview only: these illustrative photographs do not depict our congregation. They will be replaced with authentic congregational photographs before publication.</p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {gallery.map((photo) => (
                <figure key={photo.label}>
                  {photo.src ? (
                    <a href={photo.src} target="_blank" rel="noreferrer" className="relative block aspect-[4/3] overflow-hidden border-4 border-white shadow-sm">
                      <Image src={photo.src} alt={photo.label} fill sizes="(min-width: 768px) 24vw, 45vw" className="object-cover" />
                    </a>
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-line bg-white/50 p-4 text-center text-sm text-ink/70">Future congregation photograph</div>
                  )}
                  <figcaption className="mt-2 text-sm text-ink/85">{photo.label}{photo.placeholder && photo.src ? " (illustrative)" : ""}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-line bg-white/40">
        <div className="wrap py-14 md:py-20">
          <div className="max-w-3xl">
            <h2 className="text-4xl text-navy">Growing together, serving together</h2>
            <p className="mt-6 text-lg text-ink/90">We believe that God has given each of us gifts and opportunities to contribute to the life and ministry of his church. As we continue our journey through the Scriptures, particularly our study of Ephesians, we are prayerfully exploring what it means to grow together as a mature Christian community, to develop spiritual leadership, and to equip one another for works of service.</p>
            <p className="mt-4 text-lg text-ink/90">As we approach our centennial, part of our vision for the future is to nurture a congregation in which more of our members discover and develop their God-given gifts, spiritual leaders are encouraged and developed, and each of us finds meaningful ways to participate in God’s work.</p>
            <blockquote className="mt-7 border-l-4 border-glass pl-5 font-display text-2xl italic text-navy">“From him the whole body … grows and builds itself up in love, as each part does its work.”<cite className="mt-2 block text-base not-italic">Ephesians 4:16 (NIV)</cite></blockquote>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap py-16 md:py-24">
          <h2 className="text-4xl text-navy">In Sterling City since 1899. On this corner since 1927.</h2>
          <p className="mt-5 max-w-3xl text-lg text-ink/85">As we approach a century of worship and service at our present location, we are grateful for the faithfulness of those who have gone before us. We look forward with faith and expectation to what God can continue to accomplish in us and through us, for generations to come.</p>
          <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
            <div><h3 className="text-2xl text-navy">A short history</h3><ol className="mt-8 border-l-2 border-line">
              {timeline.map((t) => (
                <li key={t.year} className="relative pb-8 pl-7 last:pb-0">
                  <span className="absolute -left-[7px] top-2 h-3 w-3 bg-brick" aria-hidden="true" />
                  <p className="time text-xl font-semibold text-navy">{t.year}</p>
                  <p className="mt-1 text-ink/85">{t.text}</p>
                </li>
              ))}
            </ol>
            </div>
            <div><div className="mt-10 border-l-4 border-glass bg-white/70 p-5">
              <h3 className="text-2xl text-navy">Help us tell our story</h3>
              <p className="mt-3 text-ink/85">Our story lives in the memories of generations. As we prepare for the Centennial, we invite current and former members, friends and neighbors to share memories of worship, fellowship, baptisms, weddings, gospel meetings and service. If you have historical photographs or documents, please tell us about them too.</p>
              <Link href="/contact" className="btn btn-navy mt-5">Share a Memory</Link>
            </div><Link href="/centennial" className="btn btn-brick mt-6">Explore our centennial year</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
