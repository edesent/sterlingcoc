/** The top of every inner page: a label, a large heading and one plain sentence. */
export default function PageHead({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="border-b border-line bg-paper-deep">
      <div className="wrap py-14 md:py-20">
        <p className="label text-brick-deep">{label}</p>
        <h1 className="mt-3 max-w-4xl text-[2.6rem] text-navy md:text-6xl">{title}</h1>
        {children && <p className="mt-5 max-w-2xl text-xl text-ink/85">{children}</p>}
      </div>
    </section>
  );
}
