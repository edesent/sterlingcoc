import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { PrayerForm } from "@/components/Forms";

export const metadata: Metadata = {
  title: "Prayer",
  alternates: { canonical: "/prayer" },
  description: "We would welcome the opportunity to pray with you and for you at Sterling City Church of Christ.",
};

export default function Prayer() {
  return (
    <>
      <PageHead label="Growing together through prayer" title="You don’t have to pray alone.">
        Whatever season of life you find yourself in, we would welcome the opportunity to pray with you and for you.
      </PageHead>
      <section className="border-b border-line bg-paper-deep">
        <div className="wrap pb-10">
          <figure className="max-w-3xl border-l-2 border-brick pl-5 md:pl-6">
            <blockquote className="font-display text-2xl leading-relaxed text-navy">“I have not stopped giving thanks for you, remembering you in my prayers.”</blockquote>
            <figcaption className="label mt-3 text-brick-deep">Ephesians 1:16 (NIV)</figcaption>
          </figure>
          <a href="#request" className="btn btn-navy mt-7">Ask for prayer</a>
        </div>
      </section>
      <section>
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-2 md:gap-16 md:py-20">
          <div>
            <h2 className="text-4xl text-navy md:text-5xl">A congregation that prays.</h2>
            <p className="mt-5 text-lg text-ink/85">Prayer is an important part of our life together. We give thanks for one another, bring one another’s needs before God, and pray for the spiritual growth of those around us.</p>
            <p className="mt-4 text-lg text-ink/85">You do not have to be a member of our congregation to share a prayer request with us.</p>
          </div>
          <figure className="bg-navy p-7 text-white md:p-10">
            <p className="label text-glass-light">Praying for one another</p>
            <blockquote className="mt-4 font-display text-2xl italic leading-relaxed">“I pray that out of his glorious riches he may strengthen you with power through his Spirit in your inner being…”</blockquote>
            <figcaption className="mt-4 text-glass-light">Ephesians 3:16 (NIV)</figcaption>
          </figure>
        </div>
      </section>
      <section id="request" className="scroll-mt-24 border-y border-line bg-paper-deep">
        <div className="wrap grid gap-8 py-14 md:grid-cols-2 md:gap-16 md:py-20">
          <div>
            <p className="label text-brick-deep">You are welcome here</p>
            <h2 className="mt-3 text-4xl text-navy md:text-5xl">How can we pray for you?</h2>
            <p className="mt-5 text-lg text-ink/85">You are welcome to share as much or as little as you feel comfortable sharing. You do not have to give your name.</p>
          </div>
          <div className="border border-line bg-white p-6 md:p-9"><PrayerForm /></div>
        </div>
      </section>
      <section className="bg-navy text-white">
        <div className="wrap py-14 text-center md:py-20">
          <h2 className="text-3xl md:text-4xl">Let us remember one another in prayer.</h2>
          <blockquote className="mx-auto mt-5 max-w-3xl font-display text-2xl italic">“And pray in the Spirit on all occasions with all kinds of prayers and requests. … Pray also for me…”</blockquote>
          <p className="mt-3 text-glass-light">Ephesians 6:18–19 (NIV)</p>
          <Link href="/visit" className="btn btn-ghost mt-7">Come and worship with us</Link>
        </div>
      </section>
    </>
  );
}
