import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/Forms";
import PageHead from "@/components/PageHead";
import Phone from "@/components/Phone";
import { church } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description: "Contact the Sterling City Church of Christ, send a prayer request, or share a memory for the centennial.",
};

export default function Contact() {
  return (
    <>
      <PageHead label="Contact" title="We would love to hear from you.">
        Whether you have a question about visiting, would like to learn more about our congregation, or simply want to get in touch, we welcome the opportunity to connect with you.
      </PageHead>

      <section className="border-b border-line bg-paper-deep"><div className="wrap pb-10"><figure className="max-w-3xl border-l-2 border-brick pl-5 md:pl-6"><blockquote className="font-display text-2xl leading-relaxed text-navy">“…only what is helpful for building others up according to their needs, that it may benefit those who listen.”</blockquote><figcaption className="label mt-3 text-brick-deep">Ephesians 4:29 (NIV)</figcaption></figure></div></section>
      <section>
        <div className="wrap grid gap-14 py-16 md:grid-cols-2 md:gap-16 md:py-20">
          <div>
            <h2 className="text-4xl text-navy">Send a message</h2>
            <p className="mb-7 mt-2 text-ink/85">We read every one and reply as soon as we can.</p>
            <ContactForm />
          </div>
          <div>
            <div>
              <h2 className="text-3xl text-navy">Reach us directly</h2>
              <p className="mt-3 text-lg">
                <Phone className="time font-semibold text-brick-deep underline underline-offset-4" />
              </p>
              <address className="mt-2 not-italic text-ink/85">
                {church.streetNumber} {church.street}, {church.city}, {church.stateCode} {church.zip}
                <br />
                Mail: {church.poBox}
              </address>
              <p className="mt-3 flex gap-5">
                <a href={church.mapsUrl} className="font-semibold text-brick-deep underline underline-offset-4">
                  Directions
                </a>
                <a href={church.facebook} className="font-semibold text-brick-deep underline underline-offset-4">
                  Facebook
                </a>
              </p>
            </div>
            <div id="prayer" className="mt-10 scroll-mt-32 border border-line bg-paper-deep p-6 md:p-9">
              <h2 className="text-3xl text-navy">Need prayer?</h2>
              <p className="mb-7 mt-2 text-ink/85">We would welcome the opportunity to pray with you and for you. You do not have to give your name.</p>
              <Link href="/prayer" className="btn btn-navy">Visit our Prayer page</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
