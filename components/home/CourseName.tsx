import { COURSE_SHORT } from "@/data/works";
import styles from "./CourseName.module.css";

/** 칸에 다 들어가면 전체 이름, 넘치면 약자를 보여준다. 화면 읽기 프로그램에는 늘 전체 이름이 들린다. */
export function CourseName({ children }: { children: string }) {
  const short = COURSE_SHORT[children];
  if (!short) return children;
  return (
    <span className={styles.course}>
      <span className={styles.short} aria-hidden="true">
        {short}
      </span>
      <span className={styles.full}>{children}</span>
    </span>
  );
}
