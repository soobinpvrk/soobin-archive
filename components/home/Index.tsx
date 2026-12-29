import Link from "next/link";
import type { Work } from "@/data/works";
import styles from "./Index.module.css";

export function Index({ works }: { works: Work[] }) {
  return (
    <section className={styles.index} aria-label="작업 색인">
      <ul className={styles.list}>
        {works.map((work) => {
          const cells = (
            <>
              <span className={styles.title}>{work.title}</span>
              <span className={styles.wide}>{work.course}</span>
              <span>{work.format}</span>
              <span className={styles.wide}>{work.with.join(", ")}</span>
              <span>{work.date}</span>
            </>
          );
          return (
            <li key={work.title}>
              {work.href ? (
                <Link href={work.href} className={`${styles.row} ${styles.link}`}>
                  {cells}
                </Link>
              ) : (
                <div className={styles.row}>{cells}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
