"use client";

import Image from "next/image";
import { useId, useState } from "react";
import styles from "./Reasons.module.css";

export type Reason = {
  name: string;
  reason: string;
  /** 이유 아래에 나란히 놓는 전후 그림. 너비는 모두 1200px이다. */
  pictures?: { src: string; height: number; alt: string; caption: string }[];
};

/** 요소마다 그렇게 만든 이유. 버튼 하나로 모두 펼치고 접는다. */
export function Reasons({ title, items }: { title: string; items: Reason[] }) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.reasons}>
      <h2>
        <button
          type="button"
          className={styles.button}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {title}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      </h2>
      <div id={id} className={`${styles.panel} ${open ? styles.open : ""}`}>
        <dl className={styles.list}>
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
      </div>
    </div>
  );
}
