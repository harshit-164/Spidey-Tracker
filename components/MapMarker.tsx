"use client";

import type { SpideyEvent } from "@/data/events";

export function getMarkerAsset(event: SpideyEvent): string {
  if (event.status === "featured") return "/assets/event_pin.png";
  if (event.status === "past" || event.type === "archive") return "/assets/white_pin.png";
  if (event.type === "trailer") return "/assets/event_pin.png";
  if (event.type === "premiere") return "/assets/red_pin.png";
  if (event.type === "fan-event") return "/assets/green_pin.png";
  return "/assets/red_pin.png";
}

export function fallbackCoordinates(event: SpideyEvent) {
  return {
    left: Math.min(93, Math.max(7, ((event.lng + 180) / 360) * 100)),
    top: Math.min(86, Math.max(11, ((82 - event.lat) / 150) * 100)),
  };
}

type MapMarkerProps = {
  event: SpideyEvent;
  selected: boolean;
  onSelect: (id: string) => void;
};

export function MapMarker({ event, selected, onSelect }: MapMarkerProps) {
  const { left, top } = fallbackCoordinates(event);
  return (
    <button
      type="button"
      className={`map-marker ${selected ? "is-selected" : ""} ${event.status === "past" ? "is-archived" : ""}`}
      style={{ left: `${left}%`, top: `${top}%` }}
      onClick={() => onSelect(event.id)}
      aria-label={`Open ${event.title} in ${event.city}`}
      aria-pressed={selected}
    >
      <img src={getMarkerAsset(event)} alt="" width={52} height={52} />
    </button>
  );
}
