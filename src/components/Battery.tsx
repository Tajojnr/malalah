export default function Battery() {
  return (
    <div role="status" className="flex h-full min-h-[60vh] flex-col items-center justify-center gap-8 bg-offwhite text-navy">
      <img src="/media/logo.webp" alt="Malalah" className="w-44" />
      <div className="relative flex gap-1 rounded-md border-2 border-navy p-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className={`cell h-6 w-8 rounded-sm ${i < 4 ? "bg-teal" : "bg-gold"}`} style={{ animationDelay: `${i * 0.18}s` }} />
        ))}
        <span className="absolute -right-2 top-1/2 h-3 w-1.5 -translate-y-1/2 rounded-r bg-navy" />
      </div>
      <p className="text-sm">Charging your experience</p>
    </div>
  );
}