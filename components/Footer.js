import Link from "next/link";
import styles from "./Footer.module.css";

// total and watched come from AppShell as props.
export default function Footer({ total, watched }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <strong className={styles.brand}>▶ CineList</strong>
          <p className={styles.small}>CPAN 144 Group Project · Humber</p>
        </div>

        <p className={styles.stats}>
          {total === 0
            ? "Your watchlist is empty."
            : `${total} on your watchlist · ${watched} watched`}
        </p>

        <nav className={styles.links} aria-label="Footer">
          <Link href="/movies">Browse</Link>
          <Link href="/watchlist">Watchlist</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>
    </footer>
  );
}
