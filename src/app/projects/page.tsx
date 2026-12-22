import Link from "next/link";
import Shell from "@/components/Shell";

// Sample projects for the presentation. Replace with completed work, then remove the Sample tag.
const projects = [
  ["Family home backup", "lifestyle", "Residential", "5kVA inverter, 10kWh battery, 8 panels", "Lights, fans, fridge and TV through outages."],
  ["Retail shop power", "inverter", "Commercial", "3.5kVA inverter, 5kWh battery, 4 panels", "Point of sale and lighting kept on during trading."],
  ["Office block system", "engineering", "Commercial", "10kVA inverter, 20kWh battery, 16 panels", "Computers and network supported all day."],
  ["Rooftop solar array", "solar", "Solar", "12 panel roof array", "Daytime loads supplied from the roof."],
  ["Clinic battery backup", "battery", "Essential services", "5kVA inverter, 10kWh battery", "Priority circuits for equipment and refrigeration."],
  ["Compound solar upgrade", "hero", "Residential", "5kVA inverter, 10kWh battery, 10 panels", "Less time on the generator."],
];

export default function Projects() {
  return (
    <Shell title="Projects" image="solar" intro="Examples of the kinds of systems we plan for homes and businesses.">
      <p className="text-navy/70">These are sample projects with illustrative images.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {projects.map(([name, image, type, system, result]) => (
          <article key={name} className="group overflow-hidden rounded-2xl bg-white">
            <div className="overflow-hidden"><img src={`/media/${image}.webp`} alt="" loading="lazy" className="aspect-video w-full object-cover transition duration-700 group-hover:scale-105" /></div>
            <div className="p-7">
              <p className="text-sm text-teal">{type}, sample</p>
              <h2 className="mt-1 text-2xl font-bold">{name}</h2>
              <p className="mt-3 font-semibold">{system}</p>
              <p className="mt-2 text-navy/70">{result}</p>
            </div>
          </article>
        ))}
      </div>
      <Link href="/custom-solution" className="mt-14 inline-block rounded-full bg-gold px-8 py-4 font-semibold text-ink">Plan your project</Link>
    </Shell>
  );
}