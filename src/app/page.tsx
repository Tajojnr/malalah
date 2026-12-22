import Link from "next/link";
import Film from "@/components/Film";
import Reveal from "@/components/Reveal";

const products = [
  ["inverter", "Hybrid inverters", "Manage solar, battery and grid power in one place."],
  ["battery", "Energy storage", "Keep power available after the sun goes down."],
  ["solar", "Solar panels", "Turn daylight into electricity for your property."],
];
const services = [
  ["Solar energy systems", "Panels and system design for homes and businesses."],
  ["Inverters and batteries", "Backup power for when the grid drops."],
  ["Commercial and industrial", "Power planned around your operations."],
  ["Residential energy", "Systems sized to the appliances you use."],
  ["Consultation and design", "An assessment before any recommendation."],
  ["Maintenance and support", "Help keeping your system working."],
];
const steps = ["Consultation", "Site assessment", "System design", "Installation"];

export default function Home() {
  return (
    <main>
      <section className="relative flex min-h-dvh items-end overflow-hidden">
        <Film name="hero" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-40">
          <h1 className="hero-in max-w-3xl text-5xl font-extrabold leading-[1.02] md:text-7xl" style={{ animationDelay: "1.1s" }}>Power your world. Without limits.</h1>
          <p className="hero-in mt-7 max-w-md text-lg text-white/80" style={{ animationDelay: "1.3s" }}>Reliable, intelligent and customized energy solutions designed to keep your world moving.</p>
          <div className="hero-in mt-10 flex flex-wrap gap-4" style={{ animationDelay: "1.5s" }}>
            <Link href="/custom-solution" className="rounded-full bg-gold px-8 py-4 font-semibold text-ink">Request a quote</Link>
            <Link href="/solutions" className="rounded-full border border-white/50 px-8 py-4">Explore solutions</Link>
          </div>
        </div>
      </section>

      <section className="bg-offwhite px-6 py-32 text-navy">
        <div className="mx-auto max-w-7xl">
          <Reveal><h2 className="max-w-2xl text-4xl font-extrabold md:text-5xl">Energy built around how you live and work</h2></Reveal>
          <div className="mt-16 grid gap-x-12 md:grid-cols-2">
            {services.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 2) * 120} className="border-t border-navy/15">
                <div className="py-8">
                  <h3 className="text-2xl font-bold">{t}</h3>
                  <p className="mt-2 text-navy/65">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {products.map(([name, title, text]) => (
        <section key={name} className="relative flex min-h-dvh items-end overflow-hidden">
          <Film name={name} className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
          <div className="relative mx-auto w-full max-w-7xl px-6 pb-20">
            <Reveal>
              <h2 className="text-4xl font-extrabold md:text-6xl">{title}</h2>
              <p className="mt-4 max-w-md text-white/80">{text}</p>
              <Link href="/custom-solution" className="mt-6 inline-block border-b-2 border-gold pb-1">Ask about this</Link>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="bg-navy">
        <Film name="engineering" className="h-[70vh] w-full" />
        <div className="mx-auto max-w-7xl px-6 py-24">
          <Reveal><h2 className="text-4xl font-extrabold md:text-5xl">From first call to switched on</h2></Reveal>
          <ol className="mt-14 grid gap-10 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s}><Reveal delay={i * 150} className="border-t-2 border-gold pt-6"><span className="text-gold">{i + 1}</span><h3 className="mt-3 text-xl font-bold">{s}</h3></Reveal></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative flex min-h-[80vh] items-center overflow-hidden px-6">
        <Film name="lifestyle" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-ink/60" />
        <div className="relative mx-auto w-full max-w-7xl">
          <Reveal>
            <h2 className="max-w-2xl text-4xl font-extrabold md:text-6xl">Tell us what you need to power</h2>
            <Link href="/custom-solution" className="mt-10 inline-block rounded-full bg-gold px-8 py-4 font-semibold text-ink">Request a quote</Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}