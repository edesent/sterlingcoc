"use client";

import { useState } from "react";
import Phone from "./Phone";
import { useForm } from "./useForm";

function Sent({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div role="status" className={`border-l-4 border-glass p-6 ${dark ? "bg-white/10" : "bg-white/70"}`}>
      <p className="font-display text-2xl font-bold">Thank you.</p>
      <p className="mt-2">{children}</p>
    </div>
  );
}

function Problem({ error }: { error: string }) {
  if (!error) return null;
  return (
    <p role="alert" className="border-l-4 border-brick bg-white p-4 text-ink">
      {error} <Phone className="time font-semibold underline" fallback="" />
    </p>
  );
}

/** Kept off-screen; people never see it and bots fill it in. */
function Trap({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

export function ContactForm({ topic = "", button = "Send message", messageLabel = "Your message" }: { topic?: string; button?: string; messageLabel?: string }) {
  const { submit, status, error } = useForm("contact");
  const [f, setF] = useState({ name: "", email: "", phone: "", message: "", website: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  if (status === "sent") return <Sent>Your note is on its way. Someone from the church will be in touch soon.</Sent>;

  return (
    <form
      className="relative space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        submit({ ...f, topic });
      }}
    >
      <Trap value={f.website} onChange={(v) => setF({ ...f, website: v })} />
      <div>
        <label className="field-label" htmlFor={`c-name-${topic}`}>First and last name</label>
        <input id={`c-name-${topic}`} className="field" required autoComplete="name" value={f.name} onChange={set("name")} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor={`c-phone-${topic}`}>Phone</label>
          <input id={`c-phone-${topic}`} className="field" type="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} />
        </div>
        <div>
          <label className="field-label" htmlFor={`c-email-${topic}`}>Email</label>
          <input id={`c-email-${topic}`} className="field" type="email" autoComplete="email" value={f.email} onChange={set("email")} />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor={`c-msg-${topic}`}>{messageLabel}</label>
        <textarea id={`c-msg-${topic}`} className="field" rows={5} required value={f.message} onChange={set("message")} />
      </div>
      <Problem error={error} />
      <button className="btn btn-navy" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : button}
      </button>
    </form>
  );
}

export function PrayerForm() {
  const { submit, status, error } = useForm("prayer");
  const [f, setF] = useState({ request: "", name: "", contact: "", confidential: false, wantsCall: false, website: "" });

  if (status === "sent") return <Sent>We have your request and we will pray.</Sent>;

  return (
    <form
      className="relative space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        submit(f);
      }}
    >
      <Trap value={f.website} onChange={(v) => setF({ ...f, website: v })} />
      <div>
        <label className="field-label" htmlFor="p-req">How can we pray for you?</label>
        <textarea id="p-req" className="field" rows={5} required value={f.request} onChange={(e) => setF({ ...f, request: e.target.value })} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="p-name">Your name (optional)</label>
          <input id="p-name" className="field" autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        </div>
        <div>
          <label className="field-label" htmlFor="p-contact">Phone or email (optional)</label>
          <input id="p-contact" className="field" value={f.contact} onChange={(e) => setF({ ...f, contact: e.target.value })} />
        </div>
      </div>
      <label className="flex items-start gap-3">
        <input type="checkbox" className="mt-1.5 h-5 w-5 accent-[var(--glass)]" checked={f.confidential} onChange={(e) => setF({ ...f, confidential: e.target.checked })} />
        <span>Keep this between me and the minister.</span>
      </label>
      <label className="flex items-start gap-3">
        <input type="checkbox" className="mt-1.5 h-5 w-5 accent-[var(--glass)]" checked={f.wantsCall} onChange={(e) => setF({ ...f, wantsCall: e.target.checked })} />
        <span>I would like someone to call me.</span>
      </label>
      <Problem error={error} />
      <button className="btn btn-navy" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send prayer request"}
      </button>
    </form>
  );
}

/** "Know a family we could serve?" — on a navy ground. */
export function FamilyForm() {
  const { submit, status, error } = useForm("family");
  const [f, setF] = useState({ name: "", contact: "", message: "", website: "" });

  if (status === "sent") return <Sent dark>We have it. Someone from the church will follow up with you quietly.</Sent>;

  return (
    <form
      className="relative space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        submit(f);
      }}
    >
      <Trap value={f.website} onChange={(v) => setF({ ...f, website: v })} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="f-name">Your name</label>
          <input id="f-name" className="field" required autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        </div>
        <div>
          <label className="field-label" htmlFor="f-contact">Your phone or email</label>
          <input id="f-contact" className="field" required value={f.contact} onChange={(e) => setF({ ...f, contact: e.target.value })} />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="f-msg">Who is the family, and what would help?</label>
        <textarea id="f-msg" className="field" rows={4} required value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
      </div>
      <Problem error={error} />
      <button className="btn btn-brick" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Tell the church"}
      </button>
      <p className="text-sm text-white/70">It can be your own family. What you write goes to the church and nowhere else.</p>
    </form>
  );
}
