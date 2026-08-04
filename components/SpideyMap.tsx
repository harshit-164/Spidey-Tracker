"use client";

import { useEffect, useRef, useState } from "react";

import type { SpideyEvent } from "@/data/events";
import { MapMarker } from "@/components/MapMarker";
import { createGoogleMap, type LiveMapController } from "@/lib/maps";

export type MapCommand = {
  type: "center" | "global";
  nonce: number;
};

type SpideyMapProps = {
  events: SpideyEvent[];
  selectedId?: string;
  command?: MapCommand;
  onSelect: (id: string) => void;
  onMapStatus: (message: string) => void;
};

type MapMode = "loading" | "google" | "fallback";

export function SpideyMap({ events, selectedId, command, onSelect, onMapStatus }: SpideyMapProps) {
  const googleMapElement = useRef<HTMLDivElement>(null);
  const controller = useRef<LiveMapController | null>(null);
  const [mode, setMode] = useState<MapMode>("loading");
  const fallbackView = command?.type === "global" ? "global" : "center";

  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    const mapId = process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID;
    if (!apiKey || !googleMapElement.current) {
      setMode("fallback");
      onMapStatus("GOOGLE MAPS API KEY MISSING. RUNNING FALLBACK TRACKER MAP.");
      return;
    }

    let cancelled = false;
    createGoogleMap(googleMapElement.current, apiKey, mapId, onSelect)
      .then((nextController) => {
        if (cancelled) {
          nextController.destroy();
          return;
        }
        controller.current = nextController;
        setMode("google");
        onMapStatus("TRACKER ONLINE · LIVE MAP LINKED.");
      })
      .catch(() => {
        if (cancelled) return;
        setMode("fallback");
        onMapStatus("MAP SIGNAL INTERRUPTED. RUNNING FALLBACK TRACKER MAP.");
      });

    return () => {
      cancelled = true;
      controller.current?.destroy();
      controller.current = null;
    };
  }, [onMapStatus, onSelect]);

  useEffect(() => {
    if (mode === "google") controller.current?.renderMarkers(events, selectedId);
  }, [events, mode, selectedId]);

  useEffect(() => {
    if (!command) return;
    if (command.type === "center") {
      controller.current?.centerOnDefault();
      onMapStatus("CENTERING ON NEW YORK CITY SIGNAL.");
      return;
    }
    controller.current?.showGlobal(events);
    onMapStatus("SCANNING GLOBAL WEB SIGNALS.");
  }, [command, events, onMapStatus]);

  const title = mode === "google" ? "Live Google map" : "Fallback tracker signal map";
  return (
    <section className={`spidey-map spidey-map--${mode} spidey-map--${fallbackView}`} aria-label={title}>
      <div className="google-map" ref={googleMapElement} aria-hidden={mode !== "google"} />
      {mode !== "google" ? (
        <div className="fallback-map" aria-label="Interactive fallback tracker map">
          <div className="fallback-map__coords">{fallbackView === "global" ? "GLOBAL SIGNAL GRID" : "NEW YORK SIGNAL SECTOR"}</div>
          <div className="fallback-map__measure fallback-map__measure--top" />
          <div className="fallback-map__measure fallback-map__measure--left" />
          <div className="fallback-map__markers">
            {events.map((event) => (
              <MapMarker key={event.id} event={event} selected={event.id === selectedId} onSelect={onSelect} />
            ))}
          </div>
          <img className="fallback-map__radar" src="/assets/radar.png" alt="" width={120} height={113} />
          <p className="fallback-map__notice">{mode === "loading" ? "LINKING MAP SIGNAL..." : "LOCAL TRACKER MAP // DEMO DATA"}</p>
        </div>
      ) : null}
    </section>
  );
}
