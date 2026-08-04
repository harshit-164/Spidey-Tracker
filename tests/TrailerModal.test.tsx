import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { TrailerModal } from "@/components/TrailerModal";
import { spideyEvents } from "@/data/events";

describe("TrailerModal", () => {
  it("opens the privacy-enhanced embed and closes with Escape", () => {
    const onClose = vi.fn();
    render(<TrailerModal event={spideyEvents[0]} onClose={onClose} />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByTitle(/queens web watch/i)).toHaveAttribute("src", expect.stringContaining("youtube-nocookie.com"));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledOnce();
  });
});
