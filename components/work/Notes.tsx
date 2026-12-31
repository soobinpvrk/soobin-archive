import type { ReactNode } from "react";
import styles from "./Notes.module.css";

/** 작업 아래의 설명 칸들. 푸터와 같은 모양이다. */
export function Notes({ children }: { children: ReactNode }) {
  return <div className={styles.notes}>{children}</div>;
}
