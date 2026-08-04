import { spideyEvents, type SpideyEvent } from "@/data/events";

export type EventFilter = "all" | "upcoming" | "past" | "trailer" | "featured";

export function normalizeEventData(event: SpideyEvent): SpideyEvent {
  return {
    ...event,
    title: event.title.trim(),
    city: event.city.trim(),
    country: event.country.trim(),
    description: event.description.trim(),
  };
}

export async function getSpideyEvents(): Promise<SpideyEvent[]> {
  return spideyEvents.map(normalizeEventData);
}

export async function getUpcomingEvents(): Promise<SpideyEvent[]> {
  return (await getSpideyEvents()).filter(
    (event) => event.status === "upcoming" || event.status === "featured" || event.status === "live",
  );
}

export async function getPastEvents(): Promise<SpideyEvent[]> {
  return (await getSpideyEvents()).filter((event) => event.status === "past");
}

export function filterEvents(events: SpideyEvent[], filter: EventFilter): SpideyEvent[] {
  if (filter === "all") return events;
  if (filter === "trailer") return events.filter((event) => event.type === "trailer");
  if (filter === "featured") return events.filter((event) => event.status === "featured");
  return events.filter((event) => event.status === filter);
}
