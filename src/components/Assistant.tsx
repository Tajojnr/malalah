"use client";
import Link from "next/link";
import { useState } from "react";

const answers = [
  ["What does an inverter do?", "It turns the DC power from batteries or solar panels into the AC power your appliances use."],
  ["What does a battery do?", "It stores energy so you can use it when the grid is off or the sun is down."],
  ["What size system do I need?", "It depends on your appliances and how long you run them. A site assessment gives a proper figure."],
  ["How do I get a quote?", "Use the Request a quote page and tell us what you need to power."],
];

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState<number[]>([]);
  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3">
      {open && (
        <section aria-label="Malalah help" className="max-h-[70dvh] w-[calc(100vw-2rem)] max-w-sm overflow-y-auto rounded-2xl bg-white p-5 text-sm text-navy shadow-2xl">
          <h2 className="text-lg font-bold">Malalah Energy Assistant</h2>
          <p className="mt-2">Choose a question.</p>
          <div className="mt-3 space-y-3" aria-live="polite">
            {asked.map((i) => (
              <div key={i}>
                <p className="ml-auto w-fit rounded-2xl bg-navy px-4 py-2 text-white">{answers[i][0]}</p>
                <p className="mt-2 rounded-2xl bg-offwhite px-4 py-2">{answers[i][1]}</p>
              </div>
            ))}
            {answers.map(([q], i) => !asked.includes(i) && (
              <button key={q} onClick={() => setAsked([...asked, i])} className="block rounded-full border border-teal px-4 py-2 text-teal">{q}</button>
            ))}
          </div>
          <Link href="/custom-solution" onClick={() => setOpen(false)} className="mt-4 block rounded-full bg-gold py-3 text-center font-semibold">Request a quote</Link>
        </section>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="rounded-full bg-gold px-6 py-4 font-semibold text-ink shadow-xl">{open ? "Close" : "Ask Malalah"}</button>
    </div>
  );
}