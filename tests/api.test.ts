import { describe, expect, it } from "vitest";

import { filterEvents, getPastEvents, getSpideyEvents, getUpcomingEvents, normalizeEventData } from "@/lib/api";

describe("tracker event API", () => {
  it("normalizes local seed records through the future-proof API boundary", () => {
    const event = normalizeEventData({
      id: "trim-test",
      title: "  Signal  ",
      type: "sighting",
      status: "past",
      city: "  Queens ",
      country: " USA ",
      lat: 0,
      lng: 0,
      date: "2026-01-01",
      description: "  Example  ",
    });

    expect(event).toMatchObject({ title: "Signal", city: "Queens", country: "USA", description: "Example" });
  });

  it("returns the expected local upcoming and archived records", async () => {
    const [all, upcoming, past] = await Promise.all([getSpideyEvents(), getUpcomingEvents(), getPastEvents()]);

    expect(all).toHaveLength(9);
    expect(upcoming.every((event) => ["upcoming", "featured", "live"].includes(event.status))).toBe(true);
    expect(past.every((event) => event.status === "past")).toBe(true);
  });

  it("filters event lists for every visible timeline control", async () => {
    const events = await getSpideyEvents();

    expect(filterEvents(events, "all")).toHaveLength(events.length);
    expect(filterEvents(events, "featured")).toHaveLength(1);
    expect(filterEvents(events, "trailer").every((event) => event.type === "trailer")).toBe(true);
    expect(filterEvents(events, "upcoming").every((event) => event.status === "upcoming")).toBe(true);
    expect(filterEvents(events, "past").every((event) => event.status === "past")).toBe(true);
  });
});
