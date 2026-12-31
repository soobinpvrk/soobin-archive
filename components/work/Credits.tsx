import type { Work } from "@/data/works";
import styles from "./Credits.module.css";

/** 설명 칸들의 끝에 적는 함께 만든 사람과 전문가. 한 줄에 한 명씩이다. */
export function Credits({ work }: { work: Work }) {
  const experts = work.experts ?? [];
  const groups = [
    { label: "with", names: work.with },
    { label: experts.length === 1 ? "expert" : "experts", names: experts },
  ].filter(({ names }) => names.length > 0);
  if (groups.length === 0) return null;
  return (
    <dl className={styles.credits}>
      {groups.map(({ label, names }) => (
        <div key={label}>
          <dt>{label}</dt>
          {names.map((name) => (
            <dd key={name}>{name}</dd>
          ))}
        </div>
      ))}
    </dl>
  );
}
