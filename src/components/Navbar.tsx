"use client";
import Link from "next/link";
import { useState } from "react";

const links = [["About", "/about"], ["Solutions", "/solutions"], ["Products", "/products"], ["Projects", "/projects"], ["Contact", "/contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white text-navy">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-6 py-3">
        <Link href="/" aria-label="Malalah home"><img src="/media/logo.webp" alt="Malalah" className="h-14 w-auto" /></Link>
        <button className="font-semibold lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close" : "Menu"}</button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-5 py-6 text-sm font-medium lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-10 lg:py-0`}>
          {links.map(([n, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="hover:text-teal">{n}</Link>)}
          <Link href="/custom-solution" onClick={() => setOpen(false)} className="rounded-full bg-navy px-6 py-3 text-center text-white hover:bg-teal">Request a quote</Link>
        </div>
      </nav>
    </header>
  );
}