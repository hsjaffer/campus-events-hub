import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto py-16 text-center space-y-5">
      <p className="text-7xl font-black text-blue-700 tracking-tight">404</p>
      <h1 className="text-2xl font-bold text-slate-900">Page Not Found</h1>
      <p className="text-slate-600 leading-relaxed">
        The campus event or route you requested does not exist. It may have been
        moved, removed, or the URL may contain a typo.
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="px-5 py-2.5 rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition"
        >
          Back to Home
        </Link>
        <Link
          href="/events"
          className="px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
        >
          Browse Events
        </Link>
      </div>
      <p className="text-xs font-mono text-slate-400 pt-2">
        Rendered by custom src/app/not-found.tsx
      </p>
    </div>
  );
}
