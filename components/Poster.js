import styles from "./Poster.module.css";

// A simple generated poster (gradient + title) so we don't need image files.
export default function Poster({ movie, size = "normal" }) {
  const style = {
    background: `linear-gradient(160deg, ${movie.colors[0]}, ${movie.colors[1]})`,
  };
  return (
    <div className={`${styles.poster} ${styles[size]}`} style={style} aria-hidden="true">
      <span className={styles.year}>{movie.year}</span>
      <span className={styles.title}>{movie.title}</span>
    </div>
  );
}
