import Link from "next/link";
import MoviePicker from "../components/MoviePicker";
import Poster from "../components/Poster";
import { movies } from "../data/movies";
import styles from "./page.module.css";

export default function HomePage() {
  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Your personal movie list</p>
          <h1>
            Find great movies.<br />
            <span>Never forget what to watch.</span>
          </h1>
          <p className={styles.lead}>
            Browse films, save them to your watchlist, mark them as watched and rate them, all in one place.
          </p>
          <div className={styles.actions}>
            <Link href="/movies" className="btn">Browse movies</Link>
            <Link href="/watchlist" className="btn btn-outline">My watchlist</Link>
          </div>
        </div>
      </section>

      <div className="container">
        <MoviePicker movies={movies} />

        <section className={styles.section}>
          <div className={styles.sectionHead}>
            <h2>Top rated</h2>
            <Link href="/movies" className={styles.more}>See all →</Link>
          </div>
          <div className={styles.topGrid}>
            {topRated.map((m) => (
              <Link key={m.id} href="/movies" className={styles.topItem}>
                <Poster movie={m} />
                <span className={styles.topRating}>★ {m.rating.toFixed(1)}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.features}>
          <div className={styles.feature}>
            <h3>🔎 Search & filter</h3>
            <p>Find a movie by title, genre or rating in seconds.</p>
          </div>
          <div className={styles.feature}>
            <h3>📋 Watchlist</h3>
            <p>Save movies for later. Your list is kept in your browser.</p>
          </div>
          <div className={styles.feature}>
            <h3>⭐ Rate & track</h3>
            <p>Mark movies as watched and give them your own star rating.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
