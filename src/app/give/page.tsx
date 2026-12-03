import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { centennial, church, giving } from "@/lib/site";

export const metadata: Metadata = {
  title: "Give",
  alternates: { canonical: "/give" },
  description: "Ways to give to the Sterling City Church of Christ: in person on Sunday, by mail to PO Box 606, and online.",
};

export default function Give() {
  return (
    <>
      <PageHead label="Giving" title="What is given here stays at work in Sterling City.">
        Your giving keeps the lights on at 5th Street, and in {centennial.year} it carries ten months of serving our
        neighbors and one hundred families.
      </PageHead>

      <section>
        <div className="wrap grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="py-12 md:pr-10 md:py-16">
            <p className="label text-brick-deep">Online</p>
            <h2 className="mt-2 text-3xl text-navy">{giving.url ? "Give online" : "Online giving is on its way"}</h2>
            {giving.url ? (
              <>
                <p className="mt-3 text-ink/85">Give once or set up a regular gift, from your phone or computer{giving.provider ? `, through ${giving.provider}` : ""}.</p>
                <a href={giving.url} className="btn btn-brick mt-6">
                  {giving.label}
                </a>
              </>
            ) : (
              <p className="mt-3 text-ink/85">
                We are setting up a secure way to give from your phone or computer. When it is ready the button will be
                right here. Until then, please use one of the other two ways.
              </p>
            )}
          </div>
          <div className="py-12 md:px-10 md:py-16">
            <p className="label text-brick-deep">In person</p>
            <h2 className="mt-2 text-3xl text-navy">On Sunday</h2>
            <p className="mt-3 text-ink/85">
              The offering is taken during worship each Sunday at <span className="time font-semibold">11:00 am</span>. Cash or a
              check made out to {church.name}.
            </p>
          </div>
          <div className="py-12 md:pl-10 md:py-16">
            <p className="label text-brick-deep">By mail</p>
            <h2 className="mt-2 text-3xl text-navy">Send a check</h2>
            <address className="mt-3 not-italic text-ink/85">
              {church.name}
              <br />
              {church.poBox}
              <br />
              {church.city}, {church.stateCode} {church.zip}
            </address>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-deep">
        <div className="wrap max-w-4xl py-14 md:py-20">
          <h2 className="text-3xl text-navy md:text-4xl">Giving toward the centennial</h2>
          <p className="mt-4 text-lg text-ink/85">
            If you would like your gift to go toward the centennial year and the hundred families, write “Centennial” on
            your check or envelope. The church is a 501(c)(3) organization, and gifts are tax-deductible as the law
            allows.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/centennial" className="btn btn-navy">
              See the centennial year
            </Link>
            <Link href="/contact" className="btn btn-line text-navy">
              Ask a question about giving
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
