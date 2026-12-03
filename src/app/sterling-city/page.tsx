import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = {
  title: "About Sterling City",
  alternates: { canonical: "/sterling-city" },
  description:
    "Meet Sterling City, Texas — the small West Texas community Sterling City Church of Christ has served for generations.",
};

const places = [
  {
    src: "/photos/sterling-city-welcome.webp",
    alt: "Welcome to Sterling City sign with the courthouse and trees behind it",
    title: "A town where people know one another",
    body: "Sterling City is the county seat of Sterling County and home to fewer than a thousand neighbors. The school, courthouse, churches and local businesses are all part of the same community life.",
  },
  {
    src: "/photos/sterling-county-courthouse.webp",
    alt: "Sterling County Courthouse in Sterling City, Texas",
    title: "The heart of Sterling County",
    body: "The courthouse stands near the center of town, a familiar landmark in a community shaped by ranching, oil, school life and long family histories.",    credit: "Photograph by Billy Hathorn, Wikimedia Commons, CC BY 3.0.",
  },
  {
    src: "/photos/sterling-community-gathering.webp",
    alt: "A Sterling City community gathering in the school gym",
    title: "Showing up for our neighbors",
    body: "Community life happens face to face — at school events, shared meals, local celebrations and the ordinary moments when neighbors care for one another.",
  },
];

export default function SterlingCityPage() {
  return (
    <>
      <PageHead label="Our home" title="About Sterling City">
        A small West Texas town, a county seat, and the community this congregation has called home for generations.
      </PageHead>

      <section className="overflow-hidden bg-navy-deep text-white">
        <div className="wrap grid items-center gap-10 py-12 md:grid-cols-[1.15fr_0.85fr] md:py-16">
          <Image
            src="/photos/sterling-city-highway.webp"
            alt="Sterling City city-limit sign beside the West Texas highway"
            width={1800}
            height={750}
            priority
            sizes="(min-width: 768px) 60vw, 100vw"
            className="block aspect-[12/5] w-full object-cover"
          />
          <div>
            <p className="label text-glass-light">Deep roots, open doors</p>
            <h2 className="mt-3 text-4xl md:text-5xl">Loving our neighbors starts right here.</h2>
            <p className="mt-5 text-lg text-white/85">
              Sterling City was laid out in 1891. The Church of Christ was organized here in 1899 and has
              worshiped at 901 5th Street since 1927. For generations, this congregation has shared the joys and
              challenges of small-town life with the people around it.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap grid gap-8 py-16 md:grid-cols-3 md:py-24">
          {places.map((place) => (
            <article key={place.title} className="overflow-hidden border border-line bg-white/70" data-reveal>
              <Image
                src={place.src}
                alt={place.alt}
                width={1800}
                height={1200}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-7">
                <h2 className="text-2xl text-navy">{place.title}</h2>
                <p className="mt-4 text-ink/80">{place.body}</p>
                {"credit" in place && <p className="mt-4 text-sm text-muted">{place.credit}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="wrap flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
          <div>
            <p className="label text-glass-light">You are welcome here</p>
            <h2 className="mt-3 max-w-3xl text-4xl md:text-5xl">Come meet the church that calls Sterling City home.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/visit" className="btn btn-brick">Plan a visit</Link>
            <Link href="/contact" className="btn btn-ghost">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
