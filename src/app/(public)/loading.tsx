export default function Loading() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Memuat halaman…</span>
      <div className="bg-brand-deep py-24">
        <div className="container-page space-y-5">
          <div className="skeleton h-4 w-40 !bg-white/20" />
          <div className="skeleton h-14 w-full max-w-2xl !bg-white/20" />
          <div className="skeleton h-5 w-full max-w-xl !bg-white/20" />
        </div>
      </div>
      <div className="container-page grid gap-8 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-4">
            <div className="skeleton aspect-[4/3] w-full" />
            <div className="skeleton h-4 w-1/3" />
            <div className="skeleton h-6 w-4/5" />
          </div>
        ))}
      </div>
    </div>
  );
}