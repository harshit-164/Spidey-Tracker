"use client";

import { motion } from "framer-motion";

import { SoundToggle } from "@/components/SoundToggle";

type LoadingConsoleProps = {
  message: string;
  soundOn: boolean;
  onToggleSound: () => void;
};

export function LoadingConsole({ message, soundOn, onToggleSound }: LoadingConsoleProps) {
  return (
    <div className="loading-console" aria-live="polite">
      <motion.span
        key={message}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className="loading-console__message"
      >
        {message}
      </motion.span>
      <SoundToggle soundOn={soundOn} onToggle={onToggleSound} />
    </div>
  );
}
