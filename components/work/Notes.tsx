import { Fragment, type ReactNode } from "react";
import type { Work } from "@/data/works";
import { Credits } from "./Credits";
import styles from "./Notes.module.css";

type Props = {
  work: Work;
  /** 이름 칸까지 더해 다섯 칸이 되게 넣는다. */
  children: ReactNode;
};

/** 작업 아래의 설명 다섯 칸. 푸터와 같은 모양이고, 끝에 이름을 적는다. */
export function Notes({ work, children }: Props) {
  return (
    <div className={styles.notes}>
      {children}
      <Credits work={work} />
    </div>
  );
}

/** 판형처럼 짧게 적는 설명 칸 */
export function Spec({ lines }: { lines: string[] }) {
  return (
    <p className={styles.spec}>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {line}
        </Fragment>
      ))}
    </p>
  );
}
