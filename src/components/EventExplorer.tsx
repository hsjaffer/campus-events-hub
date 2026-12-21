"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CampusEvent } from "@/lib/events";

interface EventExplorerProps {
  initialEvents: CampusEvent[];
}

const CATEGORIES = [
  "All",
  "Workshop",
  "Hackathon",
  "Career",
  "Competition",
  "Seminar",
] as const;

export function EventExplorer({ initialEvents }: EventExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialEvents.filter((event) => {
      const matchesCategory =
        category === "All" || event.category === category;
      const matchesQuery =
        q.length === 0 ||
        event.title.toLowerCase().includes(q) ||
        event.summary.toLowerCase().includes(q) ||
        event.speaker.toLowerCase().includes(q) ||
        event.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [initialEvents, query, category]);

  function toggleSaved(id: string) {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col md:flex-row md:items-center gap-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search events, speakers, or topics (e.g. AI, Security)..."
          className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
        />

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                category === cat
                  ? "bg-blue-700 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
          Saved: {savedIds.length}
        </div>
      </div>

      <p className="text-sm text-slate-500">
        Showing <strong className="text-slate-900">{filteredEvents.length}</strong>{" "}
        of {initialEvents.length} events
      </p>

      {filteredEvents.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-slate-700 font-medium">No matching events found.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-3 text-sm font-semibold text-blue-700 hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredEvents.map((event) => {
            const isSaved = savedIds.includes(event.id);
            return (
              <article
                key={event.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between hover:border-blue-300 transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                      {event.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSaved(event.id)}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-md border transition ${
                        isSaved
                          ? "bg-amber-50 text-amber-700 border-amber-300"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {isSaved ? "★ Saved" : "☆ Save"}
                    </button>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {event.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3">
                    {event.date} &middot; {event.venue}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {event.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    {event.registered}/{event.seats} registered
                  </span>
                  <Link
                    href={`/events/${event.id}`}
                    className="text-sm font-semibold text-blue-700 hover:underline"
                  >
                    View details →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
