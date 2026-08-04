"use client";

import { PixelButton } from "@/components/PixelButton";

type SideControlsProps = {
  onGlobal: () => void;
  onCenter: () => void;
  onEvents: () => void;
};

export function SideControls({ onGlobal, onCenter, onEvents }: SideControlsProps) {
  return (
    <nav className="side-controls" aria-label="Tracker map controls">
      <PixelButton variant="green" onClick={onEvents} aria-label="Show event timeline">
        LOG
      </PixelButton>
      <PixelButton variant="ghost" onClick={onGlobal} aria-label="Show global map">
        WORLD
      </PixelButton>
      <PixelButton variant="ghost" onClick={onCenter} aria-label="Center map on New York City">
        CENTER
      </PixelButton>
    </nav>
  );
}
