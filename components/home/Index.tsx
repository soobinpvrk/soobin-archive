import Link from "next/link";
import type { Work } from "@/data/works";
import { CourseName } from "./CourseName";
import styles from "./Index.module.css";

/** 헤더의 list를 누르면 내려오는 줄 목록. 메인의 카드와 순서가 같다. */
export function Index({ works }: { works: Work[] }) {
  return (
    <ul className={styles.list} aria-label="작업 목록">
      {works.map(({ title, href, course, format, date }) => (
        <li key={title}>
          <Link href={href} className={styles.row}>
            <span className={`${styles.cell} ${styles.title}`}>{title}</span>
            <span className={`${styles.cell} ${styles.wide}`}>
              <CourseName>{course}</CourseName>
            </span>
            <span className={styles.cell}>{format}</span>
            <span className={`${styles.cell} ${styles.date}`}>{date}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
