import Link from "next/link";
import type { Work } from "@/data/works";
import { CourseName } from "./CourseName";
import styles from "./Index.module.css";

/** 같은 course끼리 붙인다. course도, 그 안의 작업도 받은 순서를 지킨다. */
function groupByCourse(works: Work[]): Work[] {
  const courses = [...new Set(works.map((work) => work.course))];
  return courses.flatMap((course) => works.filter((work) => work.course === course));
}

/** 헤더의 text를 누르면 내려오는 줄 목록 */
export function Index({ works }: { works: Work[] }) {
  return (
    <ul className={styles.list} aria-label="작업 목록">
      {groupByCourse(works).map((work, i, rows) => {
        /* course 이름은 묶음의 첫 줄에만 보인다. */
        const repeated = rows[i - 1]?.course === work.course;
        return (
          <li key={work.title}>
            <Link href={work.href} className={styles.row}>
              <span className={`${styles.cell} ${styles.title}`}>{work.title}</span>
              <span
                className={`${styles.cell} ${styles.wide} ${repeated ? styles.repeated : ""}`}
              >
                <CourseName>{work.course}</CourseName>
              </span>
              <span className={styles.cell}>{work.format}</span>
              <span className={`${styles.cell} ${styles.date}`}>{work.date}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
