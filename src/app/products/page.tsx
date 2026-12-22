import Link from "next/link";
import Reveal from "@/components/Reveal";
import { products, setups, showPrices } from "@/data/products";

const naira = (s: string) => s.replaceAll("N", "\u20a6");

export default function Products() {
  return (
    <main className="bg-offwhite pb-24 text-navy">
      <header className="bg-navy px-6 pb-20 pt-44 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="hero-in text-5xl font-extrabold md:text-7xl">Products</h1>
          <p className="mt-6 max-w-xl text-white/75">Prices are market estimates, not a quotation. Images are illustrations. The right system depends on a site assessment.</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-6 pt-16 md:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <Reveal key={p.name} delay={(i % 3) * 100}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white">
              <img src={`/media/products/${p.image}.webp`} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-2xl font-bold">{p.name}</h2>
                <p className="mt-2 text-navy/70">{p.info}</p>
                <p className="mt-3 text-sm">Suits: {p.good}</p>
                <p className="mt-auto pt-6 font-head text-xl font-bold text-teal">{showPrices ? naira(p.price) : "Price on request"}</p>
                <Link href="/custom-solution" className="mt-4 rounded-full bg-navy py-3 text-center font-semibold text-white">Request a quote</Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <section className="mx-auto max-w-7xl px-6 pt-24">
        <h2 className="text-4xl font-extrabold">Sample setups</h2>
        <p className="mt-3 text-navy/70">Main equipment only. Installation, cables and mounting are extra.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {setups.map((s) => (
            <Reveal key={s.name}>
              <div className="h-full rounded-2xl border-t-4 border-gold bg-white p-8">
                <h3 className="text-2xl font-bold">{s.name}</h3>
                <ul className="mt-4 list-disc space-y-1 pl-5">{s.parts.map((x) => <li key={x}>{x}</li>)}</ul>
                <p className="mt-6 font-head text-2xl font-bold text-teal">{showPrices ? naira(s.price) : "Price on request"}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}