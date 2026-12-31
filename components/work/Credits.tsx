import { Fragment } from "react";
import type { Work } from "@/data/works";
import styles from "./Credits.module.css";

/** 작업 아래에 적는 함께 만든 사람과 전문가 */
export function Credits({ work }: { work: Work }) {
  const experts = work.experts ?? [];
  if (work.with.length === 0 && experts.length === 0) return null;
  return (
    <div className={styles.credits}>
      {work.with.length > 0 && <p>with {work.with.join(", ")}</p>}
      {experts.length > 0 && (
        <p>
          {experts.length === 1 ? "expert" : "experts"}{" "}
          {experts.map(({ name, role }, i) => (
            <Fragment key={name}>
              {i > 0 && ", "}
              <span>{role ? `${name}(${role})` : name}</span>
            </Fragment>
          ))}
        </p>
      )}
    </div>
  );
}
