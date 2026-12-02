import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex flex-col items-start py-28">
      <p className="label text-brick-deep">Page not found</p>
      <h1 className="mt-3 text-5xl text-navy">That page is not here.</h1>
      <p className="mt-4 max-w-xl text-lg text-ink/85">It may have moved. The home page will get you where you are going.</p>
      <Link href="/" className="btn btn-navy mt-8">
        Back to the home page
      </Link>
    </section>
  );
}
