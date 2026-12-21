import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllEvents, getEventById } from "@/lib/events";
import { RsvpButton } from "@/components/RsvpButton";

interface EventDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const events = await getAllEvents();
  return events.map((event) => ({ id: event.id }));
}

export default async function EventDetailPage({
  params,
}: EventDetailPageProps) {
  const { id } = await params;
  const event = await getEventById(id);

  if (!event) {
    notFound();
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link
        href="/events"
        className="inline-flex items-center text-sm font-medium text-blue-700 hover:underline"
      >
        ← Back to all events
      </Link>

      <article className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full bg-blue-50 text-blue-700">
              {event.category}
            </span>
            <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
              Route: /events/{event.id}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-slate-900">
            {event.title}
          </h1>
          <p className="text-slate-600 leading-relaxed">{event.description}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-slate-50 border border-slate-200 p-5 text-sm">
          <div>
            <p className="text-xs uppercase font-semibold text-slate-500">
              Date &amp; Time
            </p>
            <p className="font-semibold text-slate-900 mt-0.5">
              {event.date} &middot; {event.time}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase font-semibold text-slate-500">
              Venue
            </p>
            <p className="font-semibold text-slate-900 mt-0.5">{event.venue}</p>
          </div>
          <div>
            <p className="text-xs uppercase font-semibold text-slate-500">
              Speaker / Host
            </p>
            <p className="font-semibold text-slate-900 mt-0.5">
              {event.speaker}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase font-semibold text-slate-500">
              Topics
            </p>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <RsvpButton initialCount={event.registered} capacity={event.seats} />
        </div>
      </article>
    </div>
  );
}
