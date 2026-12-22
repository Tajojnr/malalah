"use client";
import { useState } from "react";

type Field = [label: string, type: string];

export default function DemoForm({ fields, button }: { fields: Field[]; button: string }) {
  const [done, setDone] = useState(false);
  const box = "mt-2 w-full rounded-lg border border-navy/20 bg-white p-3 font-normal";
  if (done) return (
    <div role="status" className="rounded-2xl bg-white p-8">
      <h2 className="text-2xl font-bold">Form completed</h2>
      <p className="mt-3">This is a preview, so nothing has been sent.</p>
      <button onClick={() => setDone(false)} className="mt-5 border-b-2 border-gold">Start again</button>
    </div>
  );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="grid max-w-3xl gap-5 md:grid-cols-2">
      {fields.map(([label, type]) => (
        <label key={label} className={`font-semibold ${type === "textarea" ? "md:col-span-2" : ""}`}>
          {label}
          {type === "textarea" ? <textarea required rows={4} className={box} /> : <input required type={type} className={box} />}
        </label>
      ))}
      <button className="rounded-full bg-navy py-4 font-semibold text-white md:col-span-2">{button}</button>
    </form>
  );
}