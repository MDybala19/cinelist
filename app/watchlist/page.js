"use client";

import Link from "next/link";
import { useState } from "react";
import Poster from "../../components/Poster";
import StarRating from "../../components/StarRating";
import { useWatchlist } from "../../components/AppShell";
import { movies } from "../../data/movies";
import styles from "./page.module.css";

const tabs = [
  { id: "all", label: "All" },
  { id: "toWatch", label: "To watch" },
  { id: "watched", label: "Watched" },
];

export default function WatchlistPage() {
  const { watchlist, toggleWatchlist, toggleWatched, rateMovie, clearWatchlist } = useWatchlist();
  const [tab, setTab] = useState("all");

  // Join the saved items with the full movie data.
  const items = watchlist
    .map((item) => ({ ...item, movie: movies.find((m) => m.id === item.id) }))
    .filter((item) => item.movie);

  const shown = items.filter((item) => {
    if (tab === "watched") return item.watched;
    if (tab === "toWatch") return !item.watched;
    return true;
  });

  const watchedCount = items.filter((i) => i.watched).length;
  const progress = items.length ? Math.round((watchedCount / items.length) * 100) : 0;

  return (
    <main className="container">
      <header className={styles.header}>
        <div>
          <h1>My watchlist</h1>
          <p>
            {items.length} saved · {watchedCount} watched
          </p>
        </div>
        {items.length > 0 && (
          <button type="button" className="btn btn-outline" onClick={clearWatchlist}>
            Clear list
          </button>
        )}
      </header>

      {items.length === 0 ? (
        <div className={styles.empty}>
          <p>Your watchlist is empty.</p>
          <Link href="/movies" className="btn">Find movies to add</Link>
        </div>
      ) : (
        <>
          <div className={styles.progress} aria-label={`${progress}% watched`}>
            <div className={styles.progressBar} style={{ width: `${progress}%` }} />
          </div>

          <div className={styles.tabs} role="tablist" aria-label="Filter watchlist">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={`${styles.tab} ${tab === t.id ? styles.tabActive : ""}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {shown.length === 0 ? (
            <p className={styles.none}>Nothing here yet.</p>
          ) : (
            <ul className={styles.list}>
              {shown.map(({ movie, watched, userRating }) => (
                <li key={movie.id} className={`${styles.item} ${watched ? styles.watched : ""}`}>
                  <Poster movie={movie} size="small" />
                  <div className={styles.info}>
                    <h3>{movie.title}</h3>
                    <p className={styles.meta}>
                      {movie.genre} · {movie.year} · {movie.runtime} min
                    </p>
                    <StarRating
                      value={userRating}
                      onChange={(n) => rateMovie(movie.id, n)}
                      label={`Your rating for ${movie.title}`}
                    />
                  </div>
                  <div className={styles.actions}>
                    <label className={styles.check}>
                      <input
                        type="checkbox"
                        checked={watched}
                        onChange={() => toggleWatched(movie.id)}
                      />
                      Watched
                    </label>
                    <button
                      type="button"
                      className={styles.remove}
                      onClick={() => toggleWatchlist(movie.id)}
                      aria-label={`Remove ${movie.title}`}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </main>
  );
}
