import Link from "next/link";
import type { Work } from "@/data/works";
import styles from "./Index.module.css";

/** 헤더의 text를 누르면 내려오는 줄 목록 */
export function Index({ works }: { works: Work[] }) {
  return (
    <ul className={styles.list} aria-label="작업 목록">
      {works.map((work) => (
        <li key={work.title}>
          <Link href={work.href} className={styles.row}>
            <span className={`${styles.cell} ${styles.title}`}>{work.title}</span>
            <span className={`${styles.cell} ${styles.wide}`}>{work.course}</span>
            <span className={styles.cell}>{work.format}</span>
            <span className={`${styles.cell} ${styles.date}`}>{work.date}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
