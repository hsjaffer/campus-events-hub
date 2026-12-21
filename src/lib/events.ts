import { readFile } from "node:fs/promises";
import path from "node:path";

export interface CampusEvent {
  id: string;
  title: string;
  category: "Workshop" | "Hackathon" | "Career" | "Competition" | "Seminar";
  date: string;
  time: string;
  venue: string;
  speaker: string;
  seats: number;
  registered: number;
  featured: boolean;
  summary: string;
  description: string;
  tags: string[];
}

export async function getAllEvents(): Promise<CampusEvent[]> {
  const filePath = path.join(process.cwd(), "src", "data", "events.json");
  const raw = await readFile(filePath, "utf-8");
  return JSON.parse(raw) as CampusEvent[];
}

export async function getEventById(id: string): Promise<CampusEvent | undefined> {
  const events = await getAllEvents();
  return events.find((event) => event.id === id);
}

export async function getFeaturedEvents(): Promise<CampusEvent[]> {
  const events = await getAllEvents();
  return events.filter((event) => event.featured);
}
