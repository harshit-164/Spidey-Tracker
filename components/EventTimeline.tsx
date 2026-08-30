"use client";

import type { SpideyEvent } from "@/data/events";
import type { EventFilter } from "@/lib/api";
import { PixelButton } from "@/components/PixelButton";

const filters: { label: string; value: EventFilter }[] = [
  { label: "ALL", value: "all" },
  { label: "UPCOMING", value: "upcoming" },
  { label: "PAST", value: "past" },
  { label: "TRAILER", value: "trailer" },
  { label: "FEATURED", value: "featured" },
];

type EventTimelineProps = {
  events: SpideyEvent[];
  filter: EventFilter;
  selectedId?: string;
  onFilter: (filter: EventFilter) => void;
  onSelect: (id: string) => void;
  onWatchTrailer: (id: string) => void;
};

export function EventTimeline({
  events,
  filter,
  selectedId,
  onFilter,
  onSelect,
  onWatchTrailer,
}: EventTimelineProps) {
  const formatEventDate = (date: string) =>
    new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(`${date}T12:00:00`));

  return (
    <section className="event-timeline" id="events" aria-labelledby="event-log-title">
      <div className="event-timeline__topline">
        <div>
          <p className="eyebrow">ACTIVITY LOG</p>
          <h2 id="event-log-title">WEB SIGNALS</h2>
        </div>
        <div className="filter-row" aria-label="Filter sightings">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onFilter(item.value)}
              className={filter === item.value ? "is-active" : ""}
              aria-pressed={filter === item.value}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="event-timeline__list" aria-live="polite">
        {events.map((event) => {
          const displayDate = formatEventDate(event.date);

          return (
            <article
              className={`event-row ${selectedId === event.id ? "is-selected" : ""}`}
              key={event.id}
              id={`event-${event.id}`}
            >
              <button
                className="event-row__summary"
                type="button"
                onClick={() => onSelect(event.id)}
                aria-label={`View ${event.title} details in ${event.city} on ${displayDate}`}
              >
                <img src={event.image ?? "/assets/unknown.jpg"} alt="" width={52} height={52} />
                <span>
                  <strong>{event.title}</strong>
                  <small>
                    {event.city.toUpperCase()} · {displayDate}
                  </small>
                </span>
                <em>{event.status}</em>
              </button>
              {event.trailerUrl ? (
                <PixelButton
                  variant="blue"
                  onClick={() => onWatchTrailer(event.id)}
                  aria-label={`Watch ${event.title} trailer`}
                >
                  WATCH
                </PixelButton>
              ) : null}
            </article>
          );
        })}
        {events.length === 0 ? <p className="empty-log">NO SIGNALS MATCH THIS FILTER.</p> : null}
      </div>
    </section>
  );
}
