export default function GlobalLoading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading content">
      <div className="h-8 w-64 animate-pulse rounded-md bg-slate-200" />
      <div className="h-12 w-full animate-pulse rounded-lg bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-lg bg-slate-200" />
        ))}
      </div>
      <div className="h-72 w-full animate-pulse rounded-lg bg-slate-200" />
    </div>
  );
}
