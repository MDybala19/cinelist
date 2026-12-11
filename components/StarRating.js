"use client";

import { useState } from "react";
import styles from "./StarRating.module.css";

// value + onChange come from the parent. hover is local UI state only.
export default function StarRating({ value, onChange, label }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  return (
    <div className={styles.stars} role="group" aria-label={label} onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={`${styles.star} ${n <= shown ? styles.filled : ""}`}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          aria-pressed={n === value}
          onMouseEnter={() => setHover(n)}
          onClick={() => onChange(n === value ? 0 : n)}
        >
          ★
        </button>
      ))}
    </div>
  );
}
