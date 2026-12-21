"use client";

import { useState } from "react";

interface RsvpButtonProps {
  initialCount: number;
  capacity: number;
}

export function RsvpButton({ initialCount, capacity }: RsvpButtonProps) {
  const [joined, setJoined] = useState(false);
  const count = joined ? initialCount + 1 : initialCount;

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={() => setJoined((prev) => !prev)}
        className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition ${
          joined
            ? "bg-emerald-600 text-white hover:bg-emerald-700"
            : "bg-blue-700 text-white hover:bg-blue-800"
        }`}
      >
        {joined ? "✓ Seat Reserved (Cancel)" : "Reserve My Seat"}
      </button>
      <p className="text-sm text-slate-600">
        <strong className="text-slate-900">{count}</strong> / {capacity} seats filled
      </p>
    </div>
  );
}
