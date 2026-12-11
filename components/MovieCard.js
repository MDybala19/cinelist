import Poster from "./Poster";
import styles from "./MovieCard.module.css";

// Presentational card. The parent page owns the state and passes
// inWatchlist + onToggle down as props.
export default function MovieCard({ movie, inWatchlist, onToggle }) {
  return (
    <article className={styles.card}>
      <Poster movie={movie} />
      <div className={styles.body}>
        <div className={styles.row}>
          <span className={styles.genre}>{movie.genre}</span>
          <span className={styles.rating} title="Average rating">★ {movie.rating.toFixed(1)}</span>
        </div>
        <h3 className={styles.title}>{movie.title}</h3>
        <p className={styles.meta}>
          {movie.year} · {movie.runtime} min
        </p>
        <p className={styles.summary}>{movie.summary}</p>
        <button
          type="button"
          className={`btn ${inWatchlist ? "btn-outline" : ""} ${styles.button}`}
          aria-pressed={inWatchlist}
          onClick={() => onToggle(movie.id)}
        >
          {inWatchlist ? "✓ In watchlist" : "+ Add to watchlist"}
        </button>
      </div>
    </article>
  );
}
