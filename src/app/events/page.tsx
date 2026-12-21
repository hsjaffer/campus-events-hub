import { getAllEvents } from "@/lib/events";
import { EventExplorer } from "@/components/EventExplorer";

export default async function EventsPage() {
  const events = await getAllEvents();
  const loadedAt = new Date().toISOString();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            All Campus Events
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Data fetched on the server and passed into an interactive Client
            Component for live search, filtering, and bookmarking.
          </p>
        </div>
        <span className="text-xs font-mono text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
          Server loaded: {loadedAt.slice(0, 19).replace("T", " ")} UTC
        </span>
      </div>

      <EventExplorer initialEvents={events} />
    </div>
  );
}
