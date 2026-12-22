import Link from "next/link";
import Shell from "@/components/Shell";

const values = [
  ["Honest sizing", "We start with what you actually run, then recommend a system."],
  ["Clean installation", "Neat cabling, safe protection and a clear handover."],
  ["Support after switch-on", "Help with maintenance and faults once the system is running."],
];
const team = [["Engineering", "Designs each system around the load."], ["Installation", "Fits, tests and commissions on site."], ["Customer care", "Keeps you informed from enquiry to support."]];

export default function About() {
  return (
    <Shell title="About Malalah" image="engineering" intro="We design and install solar, inverter and battery systems so homes and businesses can keep working.">
      <div className="grid gap-12 md:grid-cols-2">
        <div><h2 className="text-3xl font-extrabold">Our mission</h2><p className="mt-4 text-lg text-navy/75">To make dependable power practical, with systems that fit the way people live and work.</p></div>
        <div><h2 className="text-3xl font-extrabold">Our vision</h2><p className="mt-4 text-lg text-navy/75">Communities where a power cut no longer stops the day.</p></div>
      </div>
      <h2 className="mt-24 text-4xl font-extrabold">How we work</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {values.map(([t, d]) => <div key={t} className="border-t-4 border-gold pt-5"><h3 className="text-xl font-bold">{t}</h3><p className="mt-3 text-navy/70">{d}</p></div>)}
      </div>
      <img src="/media/lifestyle.webp" alt="Illustration of a powered home" loading="lazy" className="mt-24 max-h-[520px] w-full rounded-2xl object-cover" />
      <h2 className="mt-24 text-4xl font-extrabold">Our teams</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {team.map(([t, d]) => <div key={t} className="rounded-2xl bg-white p-7"><h3 className="text-xl font-bold">{t}</h3><p className="mt-3 text-navy/70">{d}</p></div>)}
      </div>
      <Link href="/book-consultation" className="mt-16 inline-block rounded-full bg-navy px-8 py-4 font-semibold text-white">Book a consultation</Link>
    </Shell>
  );
}