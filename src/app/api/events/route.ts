import { NextRequest, NextResponse } from "next/server";
import { getAllEvents } from "@/lib/events";
import { getServerConfig } from "@/lib/env";
import {
  checkRateLimit,
  getClientIdentifier,
  rateLimitHeaders,
} from "@/lib/rate-limit";
import {
  eventsQuerySchema,
  findUnexpectedQueryKeys,
} from "@/lib/validation";

export async function GET(request: NextRequest) {
  const clientId = getClientIdentifier(request);
  const limitResult = checkRateLimit(`events:${clientId}`);
  const rlHeaders = rateLimitHeaders(limitResult);

  if (!limitResult.allowed) {
    return NextResponse.json(
      {
        status: "error",
        message: "Too many requests. Please try again shortly.",
      },
      { status: 429, headers: rlHeaders }
    );
  }

  const { searchParams } = new URL(request.url);
  const unknownKeys = findUnexpectedQueryKeys(searchParams);
  if (unknownKeys.length > 0) {
    return NextResponse.json(
      {
        status: "error",
        message: "Invalid query parameter(s).",
        details: unknownKeys.map((k) => `Unexpected parameter: ${k}`),
      },
      { status: 400, headers: rlHeaders }
    );
  }

  const parsed = eventsQuerySchema.safeParse({
    category: searchParams.get("category") ?? undefined,
    q: searchParams.get("q") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      {
        status: "error",
        message: "Invalid query parameters.",
        details: parsed.error.issues.map((issue) => issue.message),
      },
      { status: 400, headers: rlHeaders }
    );
  }

  const events = await getAllEvents();
  const category = parsed.data.category?.toLowerCase();
  const query = parsed.data.q?.toLowerCase();

  const filtered = events.filter((event) => {
    const okCategory = !category || event.category.toLowerCase() === category;
    const okQuery =
      !query ||
      event.title.toLowerCase().includes(query) ||
      event.summary.toLowerCase().includes(query);
    return okCategory && okQuery;
  });

  const { campusName } = getServerConfig();

  return NextResponse.json(
    {
      status: "ok",
      campus: campusName,
      serverTimestamp: new Date().toISOString(),
      total: filtered.length,
      events: filtered,
    },
    { headers: rlHeaders }
  );
}
