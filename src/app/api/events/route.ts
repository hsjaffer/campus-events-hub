import { NextRequest, NextResponse } from "next/server";
import { getAllEvents } from "@/lib/events";
import { getServerConfig } from "@/lib/env";

export async function GET(request: NextRequest) {
  const events = await getAllEvents();
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category")?.toLowerCase();
  const query = searchParams.get("q")?.toLowerCase();

  const filtered = events.filter((event) => {
    const okCategory = !category || event.category.toLowerCase() === category;
    const okQuery =
      !query ||
      event.title.toLowerCase().includes(query) ||
      event.summary.toLowerCase().includes(query);
    return okCategory && okQuery;
  });

  const { campusName, maskedEditionKey, runtime } = getServerConfig();

  return NextResponse.json({
    status: "ok",
    campus: campusName,
    runtime,
    editionKey: maskedEditionKey,
    serverTimestamp: new Date().toISOString(),
    total: filtered.length,
    events: filtered,
  });
}
