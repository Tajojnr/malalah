import Shell from "@/components/Shell";

const faqs = [
  ["What size system do I need?", "It depends on your appliances and how long you run them. We confirm it with an assessment."],
  ["Does solar work on cloudy days?", "Yes, but panels produce less. Batteries and the grid can cover the gap."],
  ["Can I add more batteries later?", "Often yes, if the inverter and battery are designed for expansion."],
  ["How do I get a price?", "Send a quote request with your location and the appliances you want to power."],
];

export default function Faq() {
  return (
    <Shell title="Questions" image="solar" intro="Straight answers before you choose a system.">
      {faqs.map(([q, a]) => (
        <details key={q} className="border-b border-navy/15 py-6">
          <summary className="cursor-pointer text-xl font-bold">{q}</summary>
          <p className="mt-3 max-w-2xl text-navy/70">{a}</p>
        </details>
      ))}
    </Shell>
  );
}