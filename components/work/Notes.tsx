import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./Notes.module.css";

/** 작업 아래의 설명 칸들. 푸터와 같은 모양이다. */
export function Notes({ children }: { children: ReactNode }) {
  return <div className={styles.notes}>{children}</div>;
}

export type Reason = {
  name: string;
  reason: string;
  /** 이유 아래에 나란히 놓는 전후 그림. 너비는 모두 1200px이다. */
  pictures?: { src: string; height: number; alt: string; caption: string }[];
};

/** 소개 글과, 요소마다 그렇게 만든 이유 */
export function Reasons({
  children,
  items,
}: {
  children: ReactNode;
  items: Reason[];
}) {
  return (
    <Notes>
      <p className={styles.intro}>{children}</p>
      <dl className={styles.reasons}>
        {items.map(({ name, reason, pictures }) => (
          <div key={name} className={styles.row}>
            <dt>{name}</dt>
            <dd>
              <p>{reason}</p>
              {pictures && (
                <div className={styles.pictures}>
                  {pictures.map(({ src, height, alt, caption }) => (
                    <figure key={src}>
                      <Image
                        src={src}
                        alt={alt}
                        width={1200}
                        height={height}
                        sizes="(max-width: 760px) 100vw, 33vw"
                      />
                      <figcaption>{caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Notes>
  );
}
