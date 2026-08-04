import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { spideyEvents } from "@/data/events";
import { fallbackCoordinates, getMarkerAsset, MapMarker } from "@/components/MapMarker";

describe("MapMarker", () => {
  it("maps status and event type to supplied pixel pin assets", () => {
    expect(getMarkerAsset(spideyEvents[0])).toBe("/assets/event_pin.png");
    expect(getMarkerAsset(spideyEvents.find((event) => event.type === "fan-event")!)).toBe("/assets/green_pin.png");
    expect(getMarkerAsset(spideyEvents.find((event) => event.type === "premiere")!)).toBe("/assets/red_pin.png");
    expect(getMarkerAsset(spideyEvents.find((event) => event.status === "past")!)).toBe("/assets/white_pin.png");
  });

  it("keeps fallback coordinates inside the readable signal grid and exposes marker selection", () => {
    const event = spideyEvents[0];
    const position = fallbackCoordinates(event);
    const onSelect = vi.fn();
    render(<MapMarker event={event} selected={false} onSelect={onSelect} />);

    expect(position.left).toBeGreaterThanOrEqual(7);
    expect(position.top).toBeGreaterThanOrEqual(11);
    fireEvent.click(screen.getByRole("button", { name: /open queens web watch/i }));
    expect(onSelect).toHaveBeenCalledWith(event.id);
  });
});
