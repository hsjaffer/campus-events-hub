import Link from "next/link";
import { getAllEvents, getFeaturedEvents } from "@/lib/events";
import { getServerConfig } from "@/lib/env";

export default async function HomePage() {
  const [featured, allEvents] = await Promise.all([
    getFeaturedEvents(),
    getAllEvents(),
  ]);
  const { campusName, hasEditionKey, runtime } = getServerConfig();

  const totalSeats = allEvents.reduce((sum, e) => sum + e.seats, 0);
  const totalRegistered = allEvents.reduce((sum, e) => sum + e.registered, 0);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 text-white p-8 md:p-12 shadow-lg">
        <span className="inline-block text-xs font-semibold tracking-wider uppercase bg-white/15 border border-white/25 px-3 py-1 rounded-full mb-4">
          CSC337 Assignment 3 &middot; Fall 2026
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight max-w-3xl leading-tight">
          Discover COMSATS Campus Events — Fall 2026
        </h1>
        <p className="mt-4 text-blue-100 max-w-2xl text-base leading-relaxed">
          Explore workshops, hackathons, seminars, and career fairs hosted at{" "}
          {campusName}. Server-rendered with Next.js App Router, interactive
          Client Components, and JSON API Route Handlers.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/events"
            className="px-5 py-2.5 rounded-lg bg-white text-slate-900 font-semibold text-sm hover:bg-blue-50 transition"
          >
            Browse All Events
          </Link>
          <Link
            href="/api/events"
            className="px-5 py-2.5 rounded-lg border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition"
          >
            Inspect API Route
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-blue-200 text-xs">Active Events</p>
            <p className="text-2xl font-bold">{allEvents.length}</p>
          </div>
          <div>
            <p className="text-blue-200 text-xs">Registered Students</p>
            <p className="text-2xl font-bold">{totalRegistered}</p>
          </div>
          <div>
            <p className="text-blue-200 text-xs">Total Capacity</p>
            <p className="text-2xl font-bold">{totalSeats}</p>
          </div>
          <div>
            <p className="text-blue-200 text-xs">Server Env Status</p>
            <p className="text-sm font-semibold mt-1.5 text-emerald-300">
              {hasEditionKey ? `Loaded (${runtime})` : "Missing Key"}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Featured Highlights
            </h2>
            <p className="text-sm text-slate-500">
              Loaded directly on the server from{" "}
              <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                src/data/events.json
              </code>
            </p>
          </div>
          <Link
            href="/events"
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            View all {allEvents.length} events →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featured.map((event) => (
            <article
              key={event.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                  {event.category}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {event.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {event.date} &middot; {event.time}
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {event.summary}
                </p>
              </div>
              <Link
                href={`/events/${event.id}`}
                className="mt-5 inline-flex items-center text-sm font-semibold text-blue-700 hover:underline"
              >
                Open event page →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
