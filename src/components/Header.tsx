import Link from "next/link";

interface HeaderProps {
  campusName: string;
}

export function Header({ campusName }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="h-9 w-9 rounded-lg bg-blue-700 text-white font-bold grid place-items-center text-sm">
            CE
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900 leading-tight">
              Campus Events Hub
            </p>
            <p className="text-[11px] text-slate-500 leading-tight">
              {campusName}
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-2 text-sm font-medium">
          <Link
            href="/"
            className="px-3.5 py-2 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-blue-700 transition"
          >
            Home
          </Link>
          <Link
            href="/events"
            className="px-3.5 py-2 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-blue-700 transition"
          >
            Events
          </Link>
          <Link
            href="/about"
            className="px-3.5 py-2 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-blue-700 transition"
          >
            About
          </Link>
          <Link
            href="/api/events"
            className="ml-1 px-3.5 py-2 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition"
          >
            API JSON
          </Link>
        </nav>
      </div>
    </header>
  );
}
