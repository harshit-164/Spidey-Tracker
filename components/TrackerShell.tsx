"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";

import type { SpideyEvent } from "@/data/events";
import { spideyEvents } from "@/data/events";
import { EventTimeline } from "@/components/EventTimeline";
import { IntroSequence } from "@/components/IntroSequence";
import { LoadingConsole } from "@/components/LoadingConsole";
import { PixelButton } from "@/components/PixelButton";
import { SideControls } from "@/components/SideControls";
import { SpideyMap, type MapCommand } from "@/components/SpideyMap";
import { TrailerModal } from "@/components/TrailerModal";
import { WebWatchPanel } from "@/components/WebWatchPanel";
import { filterEvents, type EventFilter } from "@/lib/api";

type Screen = "intro" | "initializing" | "map";

type TrackerState = {
  screen: Screen;
  soundOn: boolean;
  filter: EventFilter;
  selectedId?: string;
  trailerEventId?: string;
  ticker: string;
};

type TrackerAction =
  | { type: "START" }
  | { type: "ONLINE" }
  | { type: "SET_SOUND"; soundOn: boolean }
  | { type: "SET_FILTER"; filter: EventFilter }
  | { type: "SELECT_EVENT"; id: string }
  | { type: "OPEN_TRAILER"; id: string }
  | { type: "CLOSE_TRAILER" }
  | { type: "SET_TICKER"; message: string };

const initialState: TrackerState = {
  screen: "intro",
  soundOn: true,
  filter: "all",
  ticker: "SELECT SOUND OPTION",
};

function trackerReducer(state: TrackerState, action: TrackerAction): TrackerState {
  switch (action.type) {
    case "START":
      return { ...state, screen: "initializing", ticker: "INITIALIZING WEB WATCH..." };
    case "ONLINE":
      return { ...state, screen: "map", ticker: "TRACKER ONLINE · 9 DEMO SIGNALS FOUND" };
    case "SET_SOUND":
      return { ...state, soundOn: action.soundOn, ticker: action.soundOn ? "SOUND CHANNEL ACTIVE" : "SOUND CHANNEL MUTED" };
    case "SET_FILTER":
      return { ...state, filter: action.filter, ticker: `${action.filter.toUpperCase()} SIGNAL FILTER ACTIVE` };
    case "SELECT_EVENT":
      return { ...state, selectedId: action.id, ticker: "SIGNAL LOCKED · VIEWING EVENT DATA" };
    case "OPEN_TRAILER":
      return { ...state, trailerEventId: action.id, selectedId: action.id, ticker: "WEB WATCH PLAYBACK ACTIVE" };
    case "CLOSE_TRAILER":
      return { ...state, trailerEventId: undefined, ticker: "RETURNED TO TRACKER MAP" };
    case "SET_TICKER":
      return { ...state, ticker: action.message };
  }
}

function FrameSlices() {
  return (
    <div className="frame-slices" aria-hidden="true">
      <i className="frame-slice frame-slice--tl" />
      <i className="frame-slice frame-slice--top" />
      <i className="frame-slice frame-slice--tr" />
      <i className="frame-slice frame-slice--left" />
      <i className="frame-slice frame-slice--right" />
      <i className="frame-slice frame-slice--bl" />
      <i className="frame-slice frame-slice--bottom" />
      <i className="frame-slice frame-slice--br" />
    </div>
  );
}

function SelectedEventPanel({ event, onView, onWatch }: { event?: SpideyEvent; onView: () => void; onWatch: () => void }) {
  if (!event) return null;
  return (
    <motion.aside className="event-inspector" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }}>
      <div className="event-inspector__header">
        <span>{event.status.toUpperCase()} SIGNAL</span>
        <span>{event.date}</span>
      </div>
      <div className="event-inspector__body">
        <img src={event.image ?? "/assets/unknown.jpg"} alt="" width={84} height={104} />
        <div>
          <h2>{event.title}</h2>
          <p>{event.city}, {event.country}</p>
          <p>{event.description}</p>
        </div>
      </div>
      <div className="event-inspector__actions">
        <PixelButton variant="blue" onClick={onView}>VIEW DETAILS</PixelButton>
        {event.trailerUrl ? <PixelButton variant="orange" onClick={onWatch}>WATCH TRAILER</PixelButton> : null}
      </div>
    </motion.aside>
  );
}

export function TrackerShell() {
  const [state, dispatch] = useReducer(trackerReducer, initialState);
  const [command, setCommand] = useState<MapCommand>();
  const commandNonce = useRef(0);
  const startupSoundRef = useRef<HTMLAudioElement>(null);
  const reducedMotion = useReducedMotion();
  const visibleEvents = useMemo(() => filterEvents(spideyEvents, state.filter), [state.filter]);
  const selectedEvent = spideyEvents.find((event) => event.id === state.selectedId);
  const trailerEvent = spideyEvents.find((event) => event.id === state.trailerEventId);

  useEffect(() => {
    if (state.screen !== "initializing") return;
    const steps = [
      [650, "SCANNING GLOBAL SIGNALS..."],
      [1300, "SYNCING MAP DATA..."],
      [1950, "CALIBRATING WEB RADAR..."],
    ] as const;
    const timers = steps.map(([delay, message]) => window.setTimeout(() => dispatch({ type: "SET_TICKER", message }), reducedMotion ? 0 : delay));
    const onlineTimer = window.setTimeout(() => dispatch({ type: "ONLINE" }), reducedMotion ? 0 : 2650);
    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(onlineTimer);
    };
  }, [reducedMotion, state.screen]);

  useEffect(() => {
    const startupSound = startupSoundRef.current;
    if (!startupSound) return;

    if (!state.soundOn) {
      startupSound.pause();
      return;
    }

    startupSound.volume = 0.4;
    void startupSound.play().catch(() => {
      // Browsers can block audible autoplay until the visitor interacts with the page.
    });
  }, [state.soundOn]);

  const selectEvent = useCallback((id: string) => dispatch({ type: "SELECT_EVENT", id }), []);
  const setSound = useCallback((soundOn: boolean) => {
    const startupSound = startupSoundRef.current;
    if (soundOn && startupSound?.paused) {
      startupSound.currentTime = 0;
    }
    dispatch({ type: "SET_SOUND", soundOn });
  }, []);
  const setMapStatus = useCallback((message: string) => dispatch({ type: "SET_TICKER", message }), []);
  const focusEvent = (id: string) => {
    selectEvent(id);
    window.requestAnimationFrame(() => document.getElementById(`event-${id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };
  const openTrailer = (id: string) => dispatch({ type: "OPEN_TRAILER", id });
  const runMapCommand = (type: MapCommand["type"]) => {
    commandNonce.current += 1;
    setCommand({ type, nonce: commandNonce.current });
  };
  const showUpcoming = () => {
    dispatch({ type: "SET_FILTER", filter: "upcoming" });
    window.requestAnimationFrame(() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <main className="tracker-page">
      <section className="tracker-shell" aria-label="Spidey Web Tracker">
        <audio ref={startupSoundRef} src="/assets/spiderman-startup.mp4" preload="auto" aria-hidden="true" />
        <FrameSlices />
        <header className="tracker-shell__header">
          <PixelButton variant="orange" onClick={() => runMapCommand("global")} aria-label="Open tracker navigation">☰</PixelButton>
          <img src="/assets/tracker_logo3.png" className="tracker-logo" alt="Spidey Tracker" width={400} height={67} />
          <PixelButton variant="ghost" onClick={() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })} aria-label="Open map filters">⌘</PixelButton>
        </header>

        <AnimatePresence mode="wait">
          {state.screen === "intro" ? (
            <motion.div key="intro" className="tracker-shell__content tracker-shell__content--intro" exit={{ opacity: 0, scale: 0.98 }}>
              <IntroSequence
                soundOn={state.soundOn}
                onSetSound={setSound}
                onStart={() => dispatch({ type: "START" })}
              />
            </motion.div>
          ) : state.screen === "initializing" ? (
            <motion.div key="initializing" className="tracker-shell__content initialization-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <img src="/assets/SM_ASCII_DOTS_WHITE.png" alt="" />
              <h1>{state.ticker}</h1>
              <div className="initialization-screen__meter"><i /><i /><i /><i /><i /></div>
            </motion.div>
          ) : (
            <motion.div key="map" className="tracker-shell__content tracker-shell__content--map" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="map-workspace">
                <SpideyMap
                  events={visibleEvents}
                  selectedId={state.selectedId}
                  command={command}
                  onSelect={selectEvent}
                  onMapStatus={setMapStatus}
                />
                <SideControls
                  onGlobal={() => runMapCommand("global")}
                  onCenter={() => runMapCommand("center")}
                  onEvents={() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                />
                <SelectedEventPanel event={selectedEvent} onView={() => selectedEvent && focusEvent(selectedEvent.id)} onWatch={() => selectedEvent && openTrailer(selectedEvent.id)} />
              </div>
              <div className="tracker-map-legend" aria-label="Marker legend">
                <span><img src="/assets/green_pin.png" alt="" /> CONFIRMED / FAN</span>
                <span><img src="/assets/red_pin.png" alt="" /> MAJOR EVENT</span>
                <span><img src="/assets/event_pin.png" alt="" /> FEATURED / MEDIA</span>
              </div>
              <EventTimeline
                events={visibleEvents}
                filter={state.filter}
                selectedId={state.selectedId}
                onFilter={(filter) => dispatch({ type: "SET_FILTER", filter })}
                onSelect={focusEvent}
                onWatchTrailer={openTrailer}
              />
              <WebWatchPanel featured={spideyEvents.filter((event) => event.image)} onSelect={focusEvent} />
            </motion.div>
          )}
        </AnimatePresence>

        <LoadingConsole message={state.ticker} soundOn={state.soundOn} onToggleSound={() => dispatch({ type: "SET_SOUND", soundOn: !state.soundOn })} />
        <div className="tracker-shell__ctas">
          <PixelButton variant="orange" onClick={() => openTrailer("nyc-brand-new-day")}>WATCH TRAILER</PixelButton>
          <PixelButton variant="orange" onClick={showUpcoming}>GET TICKETS</PixelButton>
        </div>
      </section>
      <footer className="fan-footer">
        <p>SPIDEY WEB TRACKER · FAN-MADE INTERFACE DEMO</p>
        <p>ALL SIGHTINGS, EVENTS, AND TICKET FLOWS ARE ILLUSTRATIVE. NOT AN OFFICIAL MARVEL OR SONY PRODUCT.</p>
      </footer>
      <TrailerModal event={trailerEvent} onClose={() => dispatch({ type: "CLOSE_TRAILER" })} />
    </main>
  );
}
