import type { Work } from "@/data/works";
import styles from "./Credits.module.css";

/** 설명 칸들의 끝에 적는 함께 만든 사람과 전문가. 한 칸씩 쓰고, 한 줄에 한 명씩 적는다. */
export function Credits({ work }: { work: Work }) {
  const experts = work.experts ?? [];
  return [
    { label: "with", names: work.with },
    { label: experts.length === 1 ? "expert" : "experts", names: experts },
  ]
    .filter(({ names }) => names.length > 0)
    .map(({ label, names }) => (
      <dl key={label}>
        <dt className={styles.label}>{label}</dt>
        {names.map((name) => (
          <dd key={name}>{name}</dd>
        ))}
      </dl>
    ));
}
