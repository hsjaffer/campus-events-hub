import { NextResponse } from "next/server";
import { getEventById } from "@/lib/events";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const event = await getEventById(id);

  if (!event) {
    return NextResponse.json(
      { status: "error", message: `Event '${id}' not found` },
      { status: 404 }
    );
  }

  return NextResponse.json({ status: "ok", event });
}
