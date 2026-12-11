"use client";

import { useState } from "react";
import styles from "./page.module.css";

const team = ["Michael", "Andre", "Matheus", "Oluwapelumi"];

const faqs = [
  {
    q: "What is CineList?",
    a: "CineList is a movie discovery and watchlist app. You can browse movies, filter them by genre, save them to a watchlist, and rate the ones you have watched.",
  },
  {
    q: "Where is my watchlist saved?",
    a: "In Phase 1 the watchlist is saved in your browser (localStorage), so it stays after a refresh on the same device.",
  },
  {
    q: "What is the Stadiums page?",
    a: "A bonus feature: photos of famous football stadiums that play each club's anthem when you hover over them.",
  },
  {
    q: "What is coming in later phases?",
    a: "Live movie data from an external API, movie detail pages, and more ways to organise your lists.",
  },
];

const stack = ["Next.js (App Router)", "React state & props", "CSS Modules", "Responsive design"];

export default function AboutPage() {
  // Only one FAQ answer is open at a time.
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <main className="container">
      <header className={styles.header}>
        <h1>About CineList</h1>
        <p>CPAN 144 · Group Project, Phase 1</p>
      </header>

      <div className={styles.columns}>
        <section className={styles.card}>
          <h2>Team</h2>
          <ul className={styles.team}>
            {team.map((name) => (
              <li key={name}>
                <span className={styles.avatar}>{name[0]}</span>
                {name}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.card}>
          <h2>Built with</h2>
          <ul className={styles.stack}>
            {stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className={styles.faq}>
        <h2>FAQ</h2>
        {faqs.map((item, i) => {
          const open = openIndex === i;
          return (
            <div key={item.q} className={`${styles.faqItem} ${open ? styles.faqOpen : ""}`}>
              <button
                type="button"
                className={styles.question}
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? null : i)}
              >
                {item.q}
                <span className={styles.icon} aria-hidden="true">{open ? "−" : "+"}</span>
              </button>
              {open && <p className={styles.answer}>{item.a}</p>}
            </div>
          );
        })}
      </section>
    </main>
  );
}
