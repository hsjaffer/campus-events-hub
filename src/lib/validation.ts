import { z } from "zod";

export const ALLOWED_CATEGORIES = [
  "Workshop",
  "Hackathon",
  "Career",
  "Competition",
  "Seminar",
] as const;

const ALLOWED_QUERY_KEYS = new Set(["category", "q"]);

export const eventsQuerySchema = z.object({
  category: z
    .string()
    .trim()
    .optional()
    .transform((val) => {
      if (!val) return undefined;
      return ALLOWED_CATEGORIES.find(
        (cat) => cat.toLowerCase() === val.toLowerCase()
      ) ?? val;
    })
    .refine(
      (val) =>
        val === undefined ||
        (ALLOWED_CATEGORIES as readonly string[]).includes(val),
      {
        message: `category must be one of: ${ALLOWED_CATEGORIES.join(", ")}`,
      }
    ),
  q: z
    .string()
    .trim()
    .max(80, "Search query must be 80 characters or fewer.")
    .optional(),
});

export const eventIdSchema = z
  .string()
  .trim()
  .min(1, "Event ID is required.")
  .max(64, "Event ID is too long.")
  .regex(/^[a-z0-9-]+$/, "Event ID must contain only lowercase letters, numbers, and hyphens.");

export function findUnexpectedQueryKeys(searchParams: URLSearchParams): string[] {
  const unknown: string[] = [];
  for (const key of searchParams.keys()) {
    if (!ALLOWED_QUERY_KEYS.has(key) && !unknown.includes(key)) {
      unknown.push(key);
    }
  }
  return unknown;
}
