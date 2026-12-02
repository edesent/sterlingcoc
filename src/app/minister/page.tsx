import type { Metadata } from "next";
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

            <div className="mt-12 border-l-4 border-glass bg-white/70 p-6">
              <h3 className="text-2xl text-navy">Why now</h3>
              <p className="mt-3 text-lg text-ink/85">
                In 2027 this church celebrates one hundred years in Sterling City. {pastor.first} would like to know
                the town he is serving before the year begins, and that starts with you.
              </p>
            </div>
          </div>

          <div className="border border-line bg-paper-deep p-6 md:p-9">
            <h2 className="text-3xl text-navy">Send {pastor.first} a note</h2>
            <p className="mb-7 mt-2 text-ink/85">It goes to him directly. He will write or call you back.</p>
            <ContactForm topic={`A note for ${pastor.first}`} button={`Send to ${pastor.first}`} messageLabel="Say hello, ask a question, or name a day for coffee" />
          </div>
        </div>
      </section>
    </>
  );
}
