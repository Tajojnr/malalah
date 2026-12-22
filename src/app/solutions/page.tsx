import Link from "next/link";
import Shell from "@/components/Shell";

const items = [
  ["Solar energy systems", "Panels, mounting and charging sized to your roof and daily use."],
  ["Inverters and batteries", "Automatic backup when the grid drops."],
  ["Commercial and industrial", "Systems planned around operating hours and heavy loads."],
  ["Residential energy", "Quiet power for the appliances your family relies on."],
  ["Consultation and design", "Load assessment and a written system plan."],
  ["Maintenance and support", "Checks, cleaning and fault finding."],
];

export default function Solutions() {
  return (
    <Shell title="Solutions" image="inverter" intro="From a single shop to a full office, start with the load and build up.">
      <div className="grid gap-6 md:grid-cols-2">
        {items.map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-white p-8">
            <h2 className="text-2xl font-bold">{t}</h2>
            <p className="mt-3 text-navy/70">{d}</p>
            <Link href="/custom-solution" className="mt-5 inline-block border-b-2 border-gold pb-1 font-semibold">Request this</Link>
          </div>
        ))}
      </div>
    </Shell>
  );
}