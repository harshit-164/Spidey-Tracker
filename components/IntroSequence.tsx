"use client";

import { motion, useReducedMotion } from "framer-motion";

import { PixelButton } from "@/components/PixelButton";

type IntroSequenceProps = {
  soundOn: boolean;
  onSetSound: (next: boolean) => void;
  onStart: () => void;
};

export function IntroSequence({ soundOn, onSetSound, onStart }: IntroSequenceProps) {
  const reducedMotion = useReducedMotion();
  const dropTransition = reducedMotion
    ? { duration: 0 }
    : { duration: 1.1, ease: "easeOut" as const, delay: 0.15 };

  return (
    <section className="intro-sequence" aria-labelledby="intro-heading">
      <img className="intro-watermark" src="/assets/SM_ASCII_DOTS_WHITE.png" alt="" />
      <motion.div
        className="spider-drop"
        initial={{ y: -255, rotate: 0 }}
        animate={{ y: 0, rotate: 0 }}
        transition={dropTransition}
      >
        <span className="web-rope" />
        <img className="spider-sprite" src="/assets/spiderman-intro.png" alt="" width={84} height={119} />
      </motion.div>
      <motion.div
        className="intro-sequence__copy"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reducedMotion ? 0 : 0.55 }}
      >
        <p className="eyebrow">WEB WATCH ACCESS TERMINAL</p>
        <h1 id="intro-heading">WELCOME TO THE SPIDEY WEB TRACKER.</h1>
        <p>INTERACT WITH THE MAP TO VIEW SPIDER-MAN SIGHTINGS ALL OVER THE WORLD.</p>
        <div className="boot-bars" aria-hidden="true">
          {Array.from({ length: 7 }).map((_, index) => (
            <span key={index} style={{ animationDelay: `${index * 110}ms` }} />
          ))}
        </div>
        <p className="intro-sequence__prompt">CHOOSE YOUR SETTINGS AND START TRACKING</p>
        <div className="sound-choice" role="group" aria-label="Sound preference">
          <PixelButton variant={soundOn ? "blue" : "ghost"} onClick={() => onSetSound(true)} aria-pressed={soundOn}>
            SOUND ON
          </PixelButton>
          <PixelButton variant={!soundOn ? "blue" : "ghost"} onClick={() => onSetSound(false)} aria-pressed={!soundOn}>
            SOUND OFF
          </PixelButton>
        </div>
        <PixelButton className="intro-sequence__start" onClick={onStart}>
          START TRACKING
        </PixelButton>
      </motion.div>
    </section>
  );
}
