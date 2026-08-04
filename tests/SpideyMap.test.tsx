import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SpideyMap } from "@/components/SpideyMap";
import { spideyEvents } from "@/data/events";

describe("SpideyMap fallback", () => {
  it("shows the interactive fallback and reports the missing-key status", async () => {
    const onSelect = vi.fn();
    const onMapStatus = vi.fn();
    render(<SpideyMap events={spideyEvents.slice(0, 2)} onSelect={onSelect} onMapStatus={onMapStatus} />);

    expect(await screen.findByLabelText("Interactive fallback tracker map")).toBeInTheDocument();
    expect(onMapStatus).toHaveBeenCalledWith(expect.stringContaining("GOOGLE MAPS API KEY MISSING"));
    fireEvent.click(screen.getByRole("button", { name: /open queens web watch/i }));
    expect(onSelect).toHaveBeenCalledWith("nyc-brand-new-day");
  });
});
