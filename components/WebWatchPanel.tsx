"use client";

import type { SpideyEvent } from "@/data/events";

type WebWatchPanelProps = {
  featured: SpideyEvent[];
  onSelect: (id: string) => void;
};

export function WebWatchPanel({ featured, onSelect }: WebWatchPanelProps) {
  const cards = featured.slice(0, 3);
  return (
    <section className="web-watch-panel" aria-labelledby="web-watch-title">
      <div>
        <p className="eyebrow">WEB WATCH 1.0</p>
        <h2 id="web-watch-title">SIGNAL ARCHIVE</h2>
      </div>
      <div className="web-watch-panel__cards">
        {cards.map((event, index) => (
          <button key={event.id} type="button" className="web-watch-card" onClick={() => onSelect(event.id)}>
            <img src={event.image ?? "/assets/unknown.jpg"} alt="" width={88} height={112} />
            <span>
              <small>0{index + 1} / SIGNAL</small>
              <strong>{event.title}</strong>
              <em>{event.city}</em>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
