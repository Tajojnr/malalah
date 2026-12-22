import Link from "next/link";

export default function PageStub({ title }: { title: string }) {
  return (
    <main className="min-h-[70vh] bg-navy px-6 pb-24 pt-44">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-5xl font-extrabold md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-lg text-white/75">We are preparing this page. In the meantime, tell us what you need.</p>
        <Link href="/contact" className="mt-8 inline-block rounded-full bg-gold px-7 py-3 font-semibold text-ink">Contact us</Link>
      </div>
    </main>
  );
}