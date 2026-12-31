import { Fragment, type ReactNode } from "react";
import type { Work } from "@/data/works";
import { Credits } from "./Credits";
import styles from "./Notes.module.css";

type Props = {
  work: Work;
  /** 이름 칸 앞에 놓는 설명. 넷이면 마지막 하나만, 셋 이하면 앞의 둘을 두 칸씩 쓴다. */
  children: ReactNode;
  four?: boolean;
};

/** 작업 아래의 설명 칸들. 푸터와 같은 모양이고, 끝의 한 칸에 이름을 적는다. */
export function Notes({ work, four, children }: Props) {
  const named = work.with.length > 0 || Boolean(work.experts?.length);
  return (
    <div className={`${styles.notes} ${named ? styles.named : ""} ${four ? styles.four : ""}`}>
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
