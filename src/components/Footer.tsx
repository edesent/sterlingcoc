import Link from "next/link";
import Logo from "./Logo";
import Phone from "./Phone";
import { church, nav, services } from "@/lib/site";
import { fmtTime } from "@/lib/schedule";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo kind="full" tone="white" className="h-auto w-52" />
          <p className="mt-6 max-w-sm font-display text-xl italic text-white/85">“{church.welcome}”</p>
        </div>

        <div>
          <h2 className="label text-glass-light">Each week</h2>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.id} className="flex justify-between gap-4 border-b border-white/10 pb-2">
                <span>{s.name}</span>
                <span className="time whitespace-nowrap font-semibold">{fmtTime(s.time24)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="label text-glass-light">Find us</h2>
          <address className="mt-4 not-italic leading-relaxed">
            {church.streetNumber} {church.street}
            <br />
            {church.city}, {church.stateCode} {church.zip}
            <br />
            <span className="text-white/70">Mail: {church.poBox}</span>
          </address>
          <p className="mt-3">
            <Phone className="time font-semibold underline decoration-white/40 underline-offset-4" />
          </p>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            <a href={church.mapsUrl} className="underline decoration-white/40 underline-offset-4">
              Directions
            </a>
            <a href={church.facebook} className="underline decoration-white/40 underline-offset-4">
              Facebook
            </a>
          </p>
          <Link href="/prayer#request" className="mt-4 inline-block text-lg font-semibold text-white underline decoration-white/60 underline-offset-4">Request Prayer</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6 text-sm text-white/70">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {nav.map(n => n.href === '/give' ? {...n,href:'/ministries-we-support',label:'Ministries We Support'} : n).flatMap(n => n.href === '/contact' ? [{ href: '/prayer', label: 'Prayer' }, n] : [n]).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            © <span className="time">{new Date().getFullYear()}</span> {church.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
