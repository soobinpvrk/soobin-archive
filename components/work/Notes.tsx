import { Fragment, type ReactNode } from "react";
import type { Work } from "@/data/works";
import { Credits } from "./Credits";
import styles from "./Notes.module.css";

type Props = {
  work: Work;
  /** 이름 칸이 있을 때 한 칸만 쓰는 설명. 나머지 둘은 두 칸씩 쓴다. */
  short?: "first" | "third";
  /** 설명 셋 */
  children: ReactNode;
};

/** 작업 아래의 설명 칸들. 푸터와 같은 모양이고, 끝의 한 칸에 이름을 적는다. */
export function Notes({ work, short = "third", children }: Props) {
  const named = work.with.length > 0 || Boolean(work.experts?.length);
  return (
    <div className={`${styles.notes} ${named ? styles[short] : ""}`}>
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

/** 선만 남기는 빈칸. 좁은 화면에서는 없앤다. */
export function Blank() {
  return <div className={styles.blank} aria-hidden="true" />;
}
