"use client";

type SoundToggleProps = {
  soundOn: boolean;
  onToggle: () => void;
};

export function SoundToggle({ soundOn, onToggle }: SoundToggleProps) {
  return (
    <button
      className={`sound-toggle ${soundOn ? "is-on" : ""}`}
      type="button"
      onClick={onToggle}
      aria-pressed={soundOn}
      aria-label={soundOn ? "Turn tracker sound off" : "Turn tracker sound on"}
    >
      <img src="/assets/sound_on.png" alt="" width={33} height={21} />
      <span>{soundOn ? "SOUND ON" : "SOUND OFF"}</span>
    </button>
  );
}
