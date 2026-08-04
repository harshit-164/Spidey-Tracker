"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import type { SpideyEvent } from "@/data/events";

type TrailerModalProps = {
  event?: SpideyEvent;
  onClose: () => void;
};

function TrailerScreen({ event }: { event: SpideyEvent }) {
  const [unavailable, setUnavailable] = useState(false);

  if (!event.trailerUrl || unavailable) {
    return (
      <div className="trailer-unavailable">
        <p>TRAILER SIGNAL UNAVAILABLE.</p>
        <a href="https://www.youtube.com" target="_blank" rel="noreferrer">OPEN VIDEO CHANNEL</a>
      </div>
    );
  }

  return (
    <iframe
      title={`${event.title} trailer`}
      src={`${event.trailerUrl}?rel=0&modestbranding=1`}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      onError={() => setUnavailable(true)}
    />
  );
}

export function TrailerModal({ event, onClose }: TrailerModalProps) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!event) return;
    const onKeyDown = (keyboardEvent: KeyboardEvent) => {
      if (keyboardEvent.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    closeButton.current?.focus();
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [event, onClose]);

  return (
    <AnimatePresence>
      {event ? (
        <motion.div
          className="trailer-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="trailer-title"
            className="trailer-modal"
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
            onMouseDown={(mouseEvent) => mouseEvent.stopPropagation()}
          >
            <div className="trailer-modal__bar">
              <span>WEB WATCH // PLAYBACK</span>
              <button ref={closeButton} type="button" onClick={onClose} aria-label="Close trailer player">
                × CLOSE
              </button>
            </div>
            <div className="trailer-modal__screen">
              <TrailerScreen key={event.id} event={event} />
            </div>
            <p className="trailer-modal__caption" id="trailer-title">
              {event.title} · OFFICIAL TRAILER CHANNEL
            </p>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
