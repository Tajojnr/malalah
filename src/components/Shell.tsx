import Reveal from "@/components/Reveal";

export default function Shell({ title, intro, image, children }: { title: string; intro: string; image: string; children: React.ReactNode }) {
  return (
    <main className="bg-offwhite text-navy">
      <header className="relative flex min-h-[60vh] items-end overflow-hidden bg-navy px-6 pb-16 pt-40 text-white">
        <img src={`/media/${image}.webp`} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
        <div className="relative mx-auto w-full max-w-7xl">
          <h1 className="hero-in text-5xl font-extrabold md:text-7xl">{title}</h1>
          <p className="hero-in mt-5 max-w-xl text-lg text-white/80" style={{ animationDelay: "150ms" }}>{intro}</p>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 py-20"><Reveal>{children}</Reveal></div>
    </main>
  );
}