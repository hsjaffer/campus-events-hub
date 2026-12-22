import { NextResponse } from "next/server";
import { getEventById } from "@/lib/events";
import {
  checkRateLimit,
  getClientIdentifier,
  rateLimitHeaders,
} from "@/lib/rate-limit";
import { eventIdSchema } from "@/lib/validation";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  const clientId = getClientIdentifier(request);
  const limitResult = checkRateLimit(`events-id:${clientId}`);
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

  const { id } = await context.params;
  const parsedId = eventIdSchema.safeParse(id);

  if (!parsedId.success) {
    return NextResponse.json(
      {
        status: "error",
        message: "Invalid event identifier.",
      },
      { status: 400, headers: rlHeaders }
    );
  }

  const event = await getEventById(parsedId.data);

  if (!event) {
    return NextResponse.json(
      { status: "error", message: "Event not found." },
      { status: 404, headers: rlHeaders }
    );
  }

  return NextResponse.json({ status: "ok", event }, { headers: rlHeaders });
}
