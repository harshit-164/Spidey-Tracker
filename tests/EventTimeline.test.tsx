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

    const eventDetailsAction = screen.getByRole("button", {
      name: /view queens web watch: trailer signal details in new york city on aug 22/i,
    });
    const trailerAction = screen.getByRole("button", {
      name: /watch queens web watch: trailer signal trailer/i,
    });

    expect(screen.getByText("WATCH").closest("button")).toBe(trailerAction);

    fireEvent.click(screen.getByRole("button", { name: "FEATURED" }));
    fireEvent.click(eventDetailsAction);
    fireEvent.click(trailerAction);

    expect(onFilter).toHaveBeenCalledWith("featured");
    expect(onSelect).toHaveBeenCalledWith("nyc-brand-new-day");
    expect(onWatchTrailer).toHaveBeenCalledWith("nyc-brand-new-day");
  });
});
