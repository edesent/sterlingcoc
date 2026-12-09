"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper">
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
          <Link href="/" className="flex shrink-0 items-center gap-3 whitespace-nowrap text-navy" aria-label="Sterling City Church of Christ, home">
            <Logo className="h-12 w-auto shrink-0 lg:h-14" title="" />
            <span className="leading-none">
              <span className="block font-display text-[1.4rem] font-bold tracking-tight lg:text-[1.65rem]">Sterling City</span>
              <span className="mt-1 block font-label text-[0.68rem] font-semibold uppercase tracking-[0.22em] lg:text-[0.76rem]">
                Church of Christ
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-3 2xl:gap-6">
              {nav.filter(n => n.href !== '/give').flatMap(n => n.href === '/contact' ? [{ href: '/prayer', label: 'Prayer' }, n] : [n]).map((n) => {
                const on = path === n.href;
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      aria-current={on ? "page" : undefined}
                      className={`label whitespace-nowrap border-b-2 py-2 transition-colors hover:text-brick ${
                        on ? "border-brick text-brick" : "border-transparent text-navy"
                      }`}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="phone-menu"
            className="label flex h-12 items-center gap-2 border-2 border-navy px-4 text-navy xl:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {!open && path !== "/prayer" && <Link href="/prayer#request" className="fixed bottom-5 left-4 z-40 border border-white/30 bg-navy px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-navy-deep">Need Prayer?</Link>}
      {/* A sibling of the header, never a child of it. */}
      <div
        id="phone-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] z-50 overflow-y-auto bg-navy text-white lg:top-20 xl:hidden"
      >
        <ul className="wrap py-6">
          <li>
            <Link href="/" className="block border-b border-white/15 py-4 font-display text-2xl font-bold">
              Home
            </Link>
          </li>
          {nav.filter(n => n.href !== '/give').flatMap(n => n.href === '/contact' ? [{ href: '/prayer', label: 'Prayer' }, n] : [n]).map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="block border-b border-white/15 py-4 font-display text-2xl font-bold">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
