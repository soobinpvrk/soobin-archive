import type { ReactNode } from "react";
import styles from "./Notes.module.css";

/** 작업 아래의 설명 칸들. 푸터와 같은 모양이다. */
export function Notes({ children }: { children: ReactNode }) {
  return <div className={styles.notes}>{children}</div>;
}

/** 소개 글과, 요소마다 그렇게 만든 이유 */
export function Reasons({
  children,
  items,
}: {
  children: ReactNode;
  items: { name: string; reason: string }[];
}) {
  return (
    <Notes>
      <p className={styles.intro}>{children}</p>
      <dl className={styles.reasons}>
        {items.map(({ name, reason }) => (
          <div key={name} className={styles.row}>
            <dt>{name}</dt>
            <dd>{reason}</dd>
          </div>
        ))}
      </dl>
    </Notes>
  );
}
