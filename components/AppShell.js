"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const WatchlistContext = createContext(null);
const STORAGE_KEY = "cinelist-watchlist";

// AppShell is rendered by the root layout, so its state survives
// page changes. The watchlist is "lifted" here because three different
// places need it: the Navbar (count badge), the Movies page (add/remove)
// and the Watchlist page (list, mark watched, rate).
export default function AppShell({ children }) {
  // Each item: { id, watched: boolean, userRating: number 0-5 }
  const [watchlist, setWatchlist] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load the saved list once in the browser.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) setWatchlist(saved);
    } catch {
      // Storage unavailable - just start with an empty list.
    }
    setLoaded(true);
  }, []);

  // Save whenever the list changes (after the first load).
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
    } catch {
      // Ignore storage errors.
    }
  }, [watchlist, loaded]);

  const isInWatchlist = (id) => watchlist.some((item) => item.id === id);

  const toggleWatchlist = (id) => {
    setWatchlist((list) =>
      list.some((item) => item.id === id)
        ? list.filter((item) => item.id !== id)
        : [...list, { id, watched: false, userRating: 0 }]
    );
  };

  const toggleWatched = (id) => {
    setWatchlist((list) =>
      list.map((item) => (item.id === id ? { ...item, watched: !item.watched } : item))
    );
  };

  const rateMovie = (id, userRating) => {
    setWatchlist((list) =>
      list.map((item) => (item.id === id ? { ...item, userRating } : item))
    );
  };

  const clearWatchlist = () => setWatchlist([]);

  const value = { watchlist, isInWatchlist, toggleWatchlist, toggleWatched, rateMovie, clearWatchlist };

  return (
    <WatchlistContext.Provider value={value}>
      {/* Navbar and Footer get the data they need through props. */}
      <Navbar watchlistCount={watchlist.length} />
      {children}
      <Footer
        total={watchlist.length}
        watched={watchlist.filter((item) => item.watched).length}
      />
    </WatchlistContext.Provider>
  );
}

// Pages use this hook to read the shared watchlist state.
export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error("useWatchlist must be used inside AppShell");
  return ctx;
}
