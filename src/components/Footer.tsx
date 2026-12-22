import Link from "next/link";

const columns = [
  ["Company", [["About us", "/about"], ["Projects", "/projects"], ["Contact", "/contact"]]],
  ["Energy", [["Solutions", "/solutions"], ["Products", "/products"], ["Custom solution", "/custom-solution"]]],
  ["Help", [["Book a consultation", "/book-consultation"], ["FAQ", "/faq"], ["Privacy", "/privacy"], ["Terms", "/terms"]]],
] as const;

export default function Footer() {
  return (
    <footer className="bg-white text-navy">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <img src="/media/logo.webp" alt="Malalah Power Solutions Ltd" loading="lazy" className="w-44" />
          <p className="mt-6 font-head text-2xl font-bold">Power that never fails.</p>
        </div>
        {columns.map(([title, links]) => (
          <div key={title}>
            <h2 className="font-bold">{title}</h2>
            <ul className="mt-5 space-y-3 text-navy/70">
              {links.map(([n, h]) => <li key={h}><Link href={h} className="hover:text-teal">{n}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="bg-navy px-6 py-5 text-sm text-white/70">
        <p className="mx-auto max-w-7xl">&copy; Malalah Power Solutions Ltd. All rights reserved.</p>
      </div>
    </footer>
  );
}