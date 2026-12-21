import { getServerConfig } from "@/lib/env";

export default function AboutPage() {
  const { campusName, maskedEditionKey, hasEditionKey, runtime } =
    getServerConfig();

  const architecture = [
    { route: "/", type: "Server Component", purpose: "Hero, stats & featured events" },
    { route: "/events", type: "Server + Client", purpose: "Server JSON fetch + interactive search/filter" },
    { route: "/events/[id]", type: "Dynamic Server + Client", purpose: "Event details + RSVP button" },
    { route: "/about", type: "Server Component", purpose: "Architecture & env var check" },
    { route: "/api/events", type: "Route Handler (JSON)", purpose: "REST JSON feed with query filtering" },
    { route: "/* (unknown)", type: "Custom not-found.tsx", purpose: "Styled 404 fallback page" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          About This Application
        </h1>
        <p className="mt-2 text-slate-600 leading-relaxed">
          Built for <strong>CSC337 Advanced Web Technologies</strong> at{" "}
          {campusName}. This project demonstrates Next.js App Router
          conventions, strict TypeScript typing, Server vs Client Component
          boundaries, Route Handlers, and server-side environment variables.
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h2 className="font-bold text-slate-900">Route Architecture</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
              <tr>
                <th className="px-6 py-3">Route</th>
                <th className="px-6 py-3">Rendering Type</th>
                <th className="px-6 py-3">Responsibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {architecture.map((row) => (
                <tr key={row.route}>
                  <td className="px-6 py-3 font-mono text-xs text-blue-700 font-semibold">
                    {row.route}
                  </td>
                  <td className="px-6 py-3 font-medium text-slate-800">
                    {row.type}
                  </td>
                  <td className="px-6 py-3 text-slate-600">{row.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-xl border border-blue-200 bg-blue-50/60 p-6 space-y-2">
        <h2 className="font-bold text-slate-900">
          Server-Side Environment Diagnostics
        </h2>
        <p className="text-sm text-slate-700">
          Runtime Environment:{" "}
          <span className="font-mono font-semibold text-blue-800">{runtime}</span>
        </p>
        <p className="text-sm text-slate-700">
          <code>COMSATS_CAMPUS_NAME</code>:{" "}
          <span className="font-semibold">{campusName}</span>
        </p>
        <p className="text-sm text-slate-700">
          <code>EVENTS_EDITION_KEY</code>:{" "}
          <span className="font-mono font-semibold text-emerald-700">
            {hasEditionKey ? `${maskedEditionKey} (configured on server)` : "Missing"}
          </span>
        </p>
      </section>
    </div>
  );
}
