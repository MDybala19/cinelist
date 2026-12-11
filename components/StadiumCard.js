"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./StadiumCard.module.css";

const TARGET_VOLUME = 0.6;
const FADE_STEP_MS = 40;
const FADE_STEPS = 10; // 10 steps x 40ms = 0.4s fade

// Props come from the Stadiums page, which owns the state:
//   isActive   - is this the card the user is pointing at?
//   soundOn    - has the user switched sound on? (browsers need a click first)
//   onActivate - tell the page which card is active (or null)
export default function StadiumCard({ stadium, isActive, soundOn, onActivate }) {
  const audioRef = useRef(null);
  const imageRef = useRef(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);

  const shouldPlay = isActive && soundOn && !audioFailed;

  // The server-rendered <img> can fail before React attaches onError, so
  // check once on mount whether it already failed to load.
  useEffect(() => {
    const img = imageRef.current;
    if (img && img.complete && img.naturalWidth === 0) setImageFailed(true);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const step = TARGET_VOLUME / FADE_STEPS;
    let timer;

    if (shouldPlay) {
      // Fade in from the start of the anthem.
      audio.volume = 0;
      audio.currentTime = 0;
      const attempt = audio.play();
      if (attempt) {
        attempt.catch((err) => {
          // NotAllowedError = the browser wants a click first; anything else
          // (missing or unsupported file) means this card has no usable audio.
          if (err.name !== "NotAllowedError" && err.name !== "AbortError") {
            setAudioFailed(true);
          }
        });
      }
      timer = setInterval(() => {
        audio.volume = Math.min(TARGET_VOLUME, audio.volume + step);
        if (audio.volume >= TARGET_VOLUME) clearInterval(timer);
      }, FADE_STEP_MS);
    } else if (!audio.paused) {
      // Fade out, then pause.
      timer = setInterval(() => {
        audio.volume = Math.max(0, audio.volume - step);
        if (audio.volume <= 0) {
          audio.pause();
          clearInterval(timer);
        }
      }, FADE_STEP_MS);
    }

    return () => clearInterval(timer);
  }, [shouldPlay]);

  const cardStyle = { "--club-color": stadium.color };

  return (
    <button
      type="button"
      className={`${styles.card} ${isActive ? styles.active : ""}`}
      style={cardStyle}
      aria-pressed={isActive}
      aria-label={`${stadium.club}, ${stadium.stadium}. Plays ${stadium.anthem} on hover.`}
      onMouseEnter={() => onActivate(stadium.id)}
      onMouseLeave={() => onActivate(null)}
      onFocus={() => onActivate(stadium.id)}
      onBlur={() => onActivate(null)}
      onClick={() => onActivate(isActive ? null : stadium.id)}
    >
      <div className={styles.photo}>
        {imageFailed ? (
          <div className={styles.placeholder}>{stadium.club}</div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imageRef}
            src={stadium.image}
            alt={`${stadium.stadium}, home of ${stadium.club}`}
            onError={() => setImageFailed(true)}
          />
        )}

        {isActive && soundOn && !audioFailed && (
          <span className={styles.equalizer} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        )}
      </div>

      <div className={styles.body}>
        <h3>{stadium.stadium}</h3>
        <p className={styles.club}>{stadium.club}</p>
        <p className={styles.meta}>
          {stadium.city} · opened {stadium.opened}
        </p>
        <p className={styles.anthem}>
          {audioFailed ? "Anthem file not added yet" : `Anthem: ${stadium.anthem}`}
        </p>
      </div>

      <audio
        ref={audioRef}
        src={stadium.audio}
        preload="none"
        loop
        onError={() => setAudioFailed(true)}
      />
    </button>
  );
}
