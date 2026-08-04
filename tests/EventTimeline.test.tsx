import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { EventTimeline } from "@/components/EventTimeline";
import { spideyEvents } from "@/data/events";

describe("EventTimeline", () => {
  it("surfaces filter, selection, and trailer actions", () => {
    const onFilter = vi.fn();
    const onSelect = vi.fn();
    const onWatchTrailer = vi.fn();
    render(
      <EventTimeline
        events={[spideyEvents[0]]}
        filter="all"
        onFilter={onFilter}
        onSelect={onSelect}
        onWatchTrailer={onWatchTrailer}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "FEATURED" }));
    fireEvent.click(screen.getByRole("button", { name: /queens web watch/i }));
    fireEvent.click(screen.getByRole("button", { name: "WATCH" }));

    expect(onFilter).toHaveBeenCalledWith("featured");
    expect(onSelect).toHaveBeenCalledWith("nyc-brand-new-day");
    expect(onWatchTrailer).toHaveBeenCalledWith("nyc-brand-new-day");
  });
});
