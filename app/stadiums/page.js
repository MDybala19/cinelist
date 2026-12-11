"use client";

import { useState } from "react";
import StadiumCard from "../../components/StadiumCard";
import { stadiums } from "../../data/stadiums";
import styles from "./page.module.css";

export default function StadiumsPage() {
  // State is lifted here so only one anthem can play at a time and the
  // sound switch applies to every card.
  const [soundOn, setSoundOn] = useState(false);
  const [activeId, setActiveId] = useState(null);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>Football Stadiums</h1>
          <p>
            Hover over a stadium (or tap it on a phone) to hear the club anthem.
          </p>
        </div>

        <button
          type="button"
          className={`${styles.sound} ${soundOn ? styles.soundOn : ""}`}
          aria-pressed={soundOn}
          onClick={() => setSoundOn((on) => !on)}
        >
          {soundOn ? "Sound on" : "Sound off - click to enable"}
        </button>
      </header>

      {!soundOn && (
        <p className={styles.hint} role="status">
          Browsers block audio until you click something on the page. Press the
          sound button once, then hover over any stadium.
        </p>
      )}

      <section className={styles.grid} aria-label="Stadiums">
        {stadiums.map((s) => (
          <StadiumCard
            key={s.id}
            stadium={s}
            isActive={activeId === s.id}
            soundOn={soundOn}
            onActivate={setActiveId}
          />
        ))}
      </section>
    </main>
  );
}
