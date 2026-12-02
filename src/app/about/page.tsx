import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { centennial, church, pastor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Story",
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
            <p className="mt-10 border-l-4 border-glass bg-white/70 p-5">
              We are gathering the fuller story for the centennial: names, photographs, baptisms, weddings, gospel
              meetings. If your family has a piece of it,{" "}
              <Link href="/contact" className="font-semibold text-brick-deep underline underline-offset-4">
                please share it with us
              </Link>
              .
            </p>
          </div>

          <div className="prose-church text-lg text-ink/90">
            <h2 className="text-4xl text-navy">Who we are</h2>
            <p className="mt-6 font-display text-2xl font-semibold italic text-navy">“{church.welcome}”</p>
            <p className="mt-6">
              That line is on our banner, and it is the plainest way to say what we are for. We
              want the people who already follow Jesus to grow up in him, and we want the people who do not know him
              yet to meet him.
            </p>
            <p>
              We are a small congregation in a small town, and we like it that way. People here know each other’s
              names, notice when someone is missing, and show up when life gets hard. Our Thanksgiving
              gathering each November is open to the whole community, whatever church you call home.
            </p>
            <p>
              We try to be simply Christians. The Bible is our guide, we worship in the plain way the first churches
              did, and each congregation of the Churches of Christ governs itself.
            </p>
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
