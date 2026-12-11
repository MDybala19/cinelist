"use client";

import { useState } from "react";
import MovieCard from "../../components/MovieCard";
import SearchBar from "../../components/SearchBar";
import { useWatchlist } from "../../components/AppShell";
import { movies, genres } from "../../data/movies";
import styles from "./page.module.css";

export default function MoviesPage() {
  // Filter state is lifted to the page so SearchBar (inputs) and the
  // movie grid (results) stay in sync.
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("rating");
  const { isInWatchlist, toggleWatchlist } = useWatchlist();

  const results = movies
    .filter((m) => genre === "All" || m.genre === genre)
    .filter((m) => m.title.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => {
      if (sort === "year") return b.year - a.year;
      if (sort === "title") return a.title.localeCompare(b.title);
      return b.rating - a.rating;
    });

  const resetFilters = () => {
    setQuery("");
    setGenre("All");
  };

  return (
    <main className="container">
      <header className={styles.header}>
        <h1>Browse movies</h1>
        <p>
          Showing {results.length} of {movies.length} movies
        </p>
      </header>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        genre={genre}
        onGenreChange={setGenre}
        genres={genres}
        sort={sort}
        onSortChange={setSort}
      />

      {results.length > 0 ? (
        <section className={styles.grid} aria-label="Movies">
          {results.map((m) => (
            <MovieCard
              key={m.id}
              movie={m}
              inWatchlist={isInWatchlist(m.id)}
              onToggle={toggleWatchlist}
            />
          ))}
        </section>
      ) : (
        <div className={styles.empty}>
          <p>No movies match your search.</p>
          <button type="button" className="btn" onClick={resetFilters}>
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}
