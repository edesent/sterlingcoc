import type { Metadata } from "next";
import Link from "next/link";
import { weeklyReflection } from "@/lib/weekly-reflection";
import PageHead from "@/components/PageHead";
import MissionMorningPlayer from "@/components/MissionMorningPlayer";
import { ContactForm } from "@/components/Forms";
import { church, pastor, sermons, services } from "@/lib/site";
import { fmtTime } from "@/lib/schedule";

export const metadata: Metadata = {
  title: "Growing in Christ",
  alternates: { canonical: "/grow" },
  description: "Explore Jesus through self-directed and guided Bible studies, sermons and reflections at Sterling City Church of Christ.",
};

const pathway = [
  ["Come and See", "John 1:35–51", "Discover who Jesus is and his invitation to follow him."],
  ["Discover the Love of God", "John 3:16–21", "Explore God's love and our response to it."],
  ["Remain in His Word", "John 8:30–32", "Discover what it means to continue in Jesus' teaching."],
  ["Set Free by the Truth", "John 8:32–36", "Explore the freedom Jesus offers."],
  ["Remain in Christ", "John 15:1–8", "Discover the importance of staying connected to Jesus."],
  ["Remain in His Love", "John 15:9–17", "Explore a fruitful life of obedience and love."],
  ["Love One Another", "John 13:34–35", "Consider how our relationships reveal our discipleship."],
];

export default function Grow() {
  const featured = sermons.find(s => s.title === weeklyReflection.sermonTitle && s.date === weeklyReflection.date);
  return (
    <>
      <PageHead label="Growing in Christ" title="Becoming more like Jesus, together.">
        Wherever you are on your journey of faith, we believe there is always room to grow. Through the Scriptures, prayer, meaningful relationships and serving others, we encourage one another to become more like Christ.
      </PageHead>
      <section className="bg-navy text-white">
        <div className="wrap py-10 text-center md:py-14">
          <p className="mx-auto max-w-3xl font-display text-2xl italic md:text-3xl">“This will continue until we all come to such unity in our faith and knowledge of God’s Son that we will be mature in the Lord, measuring up to the full and complete standard of Christ.”</p>
          <p className="mt-3 text-glass-light">Ephesians 4:13 (NLT)</p>
        </div>
      </section>
      <section id="pathway" className="scroll-mt-24">
        <div className="wrap py-16 md:py-24">
          <p className="label text-brick-deep">The Discipleship Pathway</p>
          <h2 className="mt-3 text-4xl text-navy md:text-5xl">Come and see. Stay and grow.</h2>
          <p className="mt-5 max-w-3xl text-xl text-ink/85">What does it mean to follow Jesus? Whether you are exploring the Christian faith for the first time, rediscovering your faith, or seeking a deeper relationship with God, we invite you to journey with us through the Scriptures.</p>
          <figure className="mt-7 max-w-3xl border-l-2 border-brick pl-5 md:pl-6">
            <blockquote className="font-display text-xl font-semibold leading-relaxed text-navy">“I pray that the eyes of your heart may be enlightened in order that you may know the hope to which he has called you…”</blockquote>
            <figcaption className="label mt-2 text-brick-deep">Ephesians 1:18</figcaption>
          </figure>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="border border-line bg-paper-deep p-6 md:p-8">
              <h3 className="text-3xl text-navy">Study at your own pace</h3>
              <p className="mt-4 text-lg text-ink/85">Read, reflect and explore the Scriptures wherever you are. No registration is required.</p>
              <a href="#study-one" className="btn btn-navy mt-6">Begin your journey</a>
            </div>
            <div className="border border-line bg-paper-deep p-6 md:p-8">
              <h3 className="text-3xl text-navy">Study with someone</h3>
              <p className="mt-4 text-lg text-ink/85">Explore the same Scriptures with someone who can listen, encourage and guide you, at a mutually convenient time.</p>
              <a href="#guided-study" className="btn btn-navy mt-6">Request a Bible study</a>
            </div>
          </div>
          <div className="mt-12 bg-navy p-6 text-white md:p-10">
            <h3 className="text-3xl md:text-4xl">Come and See: A Journey of Discipleship Through the Gospel of John</h3>
            <p className="mt-4 text-white/85">Begin with Study One below. The remaining studies are the planned journey we will develop together.</p>
            <ol className="mt-7 grid gap-x-10 md:grid-cols-2">
              {pathway.map(([title, passage, desc], i) => (
                <li key={title} className="grid grid-cols-[2rem_1fr] gap-4 border-t border-white/20 py-5">
                  <span className="time font-display text-2xl font-bold text-glass-light">{i+1}</span>
                  <div><h4 className="font-display text-2xl">{title}</h4><p className="mt-1 text-glass-light">{passage}</p><p className="mt-2 text-white/85">{desc}</p>{i===0 && <a href="#study-one" className="mt-3 inline-block font-semibold text-white underline underline-offset-4">Read Study One</a>}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section id="study-one" className="scroll-mt-24 border-y border-line bg-paper-deep">
        <article className="wrap py-16 md:py-20">
          <div className="max-w-3xl">
            <p className="label text-brick-deep">Come and See · Study One · About 20 minutes</p>
            <h2 className="mt-3 text-4xl text-navy md:text-5xl">What are you looking for?</h2>
            <p className="mt-3 text-xl text-navy">John 1:35–51</p>
            <div className="mt-8 space-y-8 text-lg text-ink/85">
              <div><h3 className="text-2xl text-navy">Begin with a question</h3><p className="mt-2">What are you searching for in life? What would you hope to discover through a relationship with Jesus?</p></div>
              <div><h3 className="text-2xl text-navy">Read the Scriptures</h3><p className="mt-2">Read John 1:35–51 in your Bible. Take your time and notice the conversations between Jesus and the people who meet him.</p></div>
              <div><h3 className="text-2xl text-navy">Explore the passage</h3><p className="mt-2">John points two disciples toward Jesus. Jesus asks what they want and invites them to come and see. Andrew then tells Simon about Jesus, and Philip invites Nathanael to come and see for himself. Notice how each encounter opens an opportunity to discover more about Jesus.</p></div>
              <div><h3 className="text-2xl text-navy">Reflect</h3><ol className="mt-3 list-decimal space-y-3 pl-6"><li>Why do you think Jesus asked the disciples what they wanted?</li><li>What do you notice about his invitation to come and see?</li><li>What do Andrew and Philip do after encountering Jesus?</li><li>What might accepting Jesus' invitation look like in your own life?</li></ol></div>
              <div><h3 className="text-2xl text-navy">Take a step</h3><p className="mt-2">Spend time this week reading about Jesus in John's Gospel. Write down something you discover about his character and a question you would like to explore. If you wish, share your question with someone you trust.</p></div>
              <div><h3 className="text-2xl text-navy">Further reading</h3><p className="mt-2">John 1:1–18; John 20:30–31.</p></div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#guided-study" className="btn btn-navy">Discuss this study with someone</a><a href="#pathway" className="btn btn-line text-navy">Return to the pathway</a></div>
          </div>
        </article>
      </section>
      <section className="bg-navy text-white">
        <div className="wrap grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div><p className="label text-glass-light">Growing together through the Scriptures</p><h2 className="mt-3 text-4xl md:text-5xl">So Much More…</h2><p className="mt-3 font-display text-2xl">A Journey Through Ephesians</p><p className="mt-5 text-lg text-white/90">Discover who we are in Christ, what it means to grow into maturity, and how we can participate in God's work in the world.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/sermons" className="btn btn-ghost">Sermon archive</Link><a href={church.youtube} className="btn btn-ghost" target="_blank" rel="noopener">More sermons on YouTube</a></div></div>
          {featured?.youtubeId && <div><div className="aspect-video bg-black"><iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${featured.youtubeId}`} title={featured.title} loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen /></div><p className="mt-3 text-white/90">{featured.title} · {featured.text}</p></div>}
        </div>
      </section>
      <section id="read-and-reflect" className="scroll-mt-24">
        <div className="wrap py-12 md:py-16">
          <p className="label text-brick-deep">Read &amp; Reflect</p><h2 className="mt-3 text-4xl text-navy md:text-5xl">{weeklyReflection.title}</h2>
          <p className="mt-3 text-lg text-muted">Reflection on {weeklyReflection.passage}</p>
          <figure className="mt-6 max-w-3xl border-l-2 border-brick pl-5"><p className="label text-brick-deep">Verse of the Week</p><blockquote className="mt-2 font-display text-2xl text-navy">“{weeklyReflection.verse}”</blockquote><figcaption className="label mt-2 text-brick-deep">{weeklyReflection.reference}</figcaption></figure>
          <div className="mt-6 max-w-3xl space-y-4 text-lg text-ink/85">{weeklyReflection.notes.map(note=><p key={note}>{note}</p>)}<p className="font-semibold text-navy">Reflect this week:</p><ul className="list-disc space-y-2 pl-6">{weeklyReflection.questions.map(question=><li key={question}>{question}</li>)}</ul></div>
          <Link href="/sermons" className="btn btn-line mt-7 text-navy">Explore the sermon archive</Link>
        </div>
      </section>
      <section className="bg-paper-deep">
        <div className="wrap py-16 md:py-20"><h2 className="text-4xl text-navy md:text-5xl">Encouragement for everyday life</h2><div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="border border-line bg-white p-6"><h3 className="text-2xl text-navy">Devotional encouragement</h3><p className="mt-3 text-ink/85">Explore articles, poetry and video or audio devotionals.</p><a href={pastor.blog} target="_blank" rel="noopener" className="mt-4 inline-block font-semibold text-brick-deep underline">Read the ministry blog</a><br/><a href="#mission-morning" className="mt-3 inline-block font-semibold text-brick-deep underline">Watch Mission Morning</a><br/><a href={pastor.missionMorningSpotify} target="_blank" rel="noopener" className="mt-3 inline-block font-semibold text-brick-deep underline">Listen to Mission Morning on Spotify — Episode One</a></div>
          <div className="border border-line bg-white p-6"><h3 className="text-2xl text-navy">Growing through prayer</h3><p className="mt-3 text-ink/85">Bring your concerns before God. We would be glad to pray with you.</p><Link href="/contact#prayer" className="mt-4 inline-block font-semibold text-brick-deep underline">Ask for prayer</Link></div>
          <div className="border border-line bg-white p-6"><h3 className="text-2xl text-navy">Study the Scriptures</h3><p className="mt-3 text-ink/85">Explore Jesus through our discipleship studies, or join us in person.</p><a href="#pathway" className="mt-4 inline-block font-semibold text-brick-deep underline">Explore the pathway</a></div>
        </div></div>
      </section>
      <section id="mission-morning" className="scroll-mt-32 border-t border-line">
        <div className="wrap grid gap-8 py-16 md:grid-cols-[1.4fr_1fr] md:items-start md:py-20">
          <MissionMorningPlayer />
          <div>
            <p className="label text-brick-deep">Encouragement for everyday life</p>
            <h2 className="mt-3 text-4xl text-navy md:text-5xl">Mission Morning</h2>
            <p className="mt-4 text-lg text-ink/85">Devotional reflections offering spiritual encouragement and helping us apply biblical truths to everyday life. Begin with Episode One, or choose from all 18 videos, including additional devotional reflections, using the controls below the player.</p>
            <a href="https://www.youtube.com/playlist?list=PL-okhERy1_txpi5cXbFsZyPM7YLTOL_aR" target="_blank" rel="noopener" className="mt-4 inline-block font-semibold text-brick-deep underline">Open the playlist on YouTube</a>
            <h3 className="mt-7 text-2xl text-navy">Prefer to listen?</h3>
            <p className="mt-2 text-ink/85">Take Mission Morning with you as you go about your day.</p>
            <a href={pastor.missionMorningSpotify} target="_blank" rel="noopener" className="btn btn-navy mt-4">Listen on Spotify — Episode One</a>
          </div>
        </div>
      </section>
      <section id="guided-study" className="scroll-mt-24">
        <div className="wrap grid gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <div><p className="label text-brick-deep">Personal Bible studies</p><h2 className="mt-3 text-4xl text-navy md:text-5xl">Let's explore the Scriptures together.</h2><p className="mt-5 text-lg text-ink/85">Tell us a little about what you would like to study and when you are available. We can arrange a time to explore your questions together.</p></div>
          <div className="border border-line bg-paper-deep p-6 md:p-8"><ContactForm topic="Request a guided Bible study" button="Request a Bible study" messageLabel="What would you like to study, and when are you available?" /></div>
        </div>
      </section>
      <section className="bg-navy text-white"><div className="wrap py-16 md:py-20"><h2 className="text-4xl md:text-5xl">We were never meant to grow alone.</h2><p className="mt-5 max-w-3xl text-lg text-white/90">Join us for Bible study and worship. We would love to grow alongside you.</p><figure className="mt-7 max-w-3xl border-l-2 border-brick pl-5 md:pl-6"><blockquote className="font-display text-xl font-semibold leading-relaxed text-white">“…being rooted and established in love, may have power, together with all the Lord’s holy people, to grasp how wide and long and high and deep is the love of Christ…”</blockquote><figcaption className="label mt-2 text-glass-light">Ephesians 3:17–18</figcaption></figure><ul className="mt-7 space-y-3">{services.map(s => <li key={s.id}><span className="font-semibold">{s.name}</span> · {fmtTime(s.time24)} · {s.rule}</li>)}</ul><Link href="/visit" className="btn btn-ghost mt-7">Come and grow with us</Link></div></section>
    </>
  );
}
