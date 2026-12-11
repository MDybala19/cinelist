import styles from "./SearchBar.module.css";

// Controlled inputs: the Movies page owns query/genre/sort and passes
// both the values and the change handlers down as props.
export default function SearchBar({ query, onQueryChange, genre, onGenreChange, genres, sort, onSortChange }) {
  return (
    <div className={styles.bar}>
      <label className={styles.search}>
        <span className={styles.srOnly}>Search movies</span>
        <input
          type="search"
          placeholder="Search by title…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </label>

      <div className={styles.genres} role="group" aria-label="Filter by genre">
        {genres.map((g) => (
          <button
            key={g}
            type="button"
            className={`${styles.chip} ${genre === g ? styles.chipActive : ""}`}
            aria-pressed={genre === g}
            onClick={() => onGenreChange(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <label className={styles.sort}>
        Sort by
        <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
          <option value="rating">Top rated</option>
          <option value="year">Newest</option>
          <option value="title">Title A–Z</option>
        </select>
      </label>
    </div>
  );
}
