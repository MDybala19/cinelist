"use client";

import { useState } from "react";
import Poster from "./Poster";
import { useWatchlist } from "./AppShell";
import styles from "./MoviePicker.module.css";

// Interactive component on the Home page: "Can't decide? Pick for me".
export default function MoviePicker({ movies }) {
  const [pickedId, setPickedId] = useState(null);
  const { isInWatchlist, toggleWatchlist } = useWatchlist();
  const picked = movies.find((m) => m.id === pickedId);

  const pickRandom = () => {
    // Avoid picking the same movie twice in a row.
    const options = movies.filter((m) => m.id !== pickedId);
    const next = options[Math.floor(Math.random() * options.length)];
    setPickedId(next.id);
  };

  return (
    <section className={styles.picker} aria-labelledby="picker-heading">
      <div className={styles.text}>
        <h2 id="picker-heading">Can&apos;t decide what to watch?</h2>
        <p>Let CineList choose a movie for tonight.</p>
        <button type="button" className="btn" onClick={pickRandom}>
          🎲 {picked ? "Pick another" : "Pick for me"}
        </button>
      </div>

      <div className={styles.result} aria-live="polite">
        {picked ? (
          <div className={styles.pick} key={picked.id}>
            <Poster movie={picked} />
            <div>
              <h3>{picked.title}</h3>
              <p className={styles.meta}>
                {picked.genre} · {picked.year} · ★ {picked.rating.toFixed(1)}
              </p>
              <p className={styles.summary}>{picked.summary}</p>
              <button
                type="button"
                className={`btn ${isInWatchlist(picked.id) ? "btn-outline" : ""}`}
                onClick={() => toggleWatchlist(picked.id)}
              >
                {isInWatchlist(picked.id) ? "✓ In watchlist" : "+ Add to watchlist"}
              </button>
            </div>
          </div>
        ) : (
          <div className={styles.empty}>Your pick will appear here 🍿</div>
        )}
      </div>
    </section>
  );
}
