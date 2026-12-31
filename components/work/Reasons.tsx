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

/** 요소마다 그렇게 만든 이유. 줄을 누르면 하나씩 따로 펼쳐진다. */
export function Reasons({ items }: { items: Reason[] }) {
  return (
    <dl className={styles.reasons}>
      {items.map((item) => (
        <Row key={item.name} {...item} />
      ))}
    </dl>
  );
}

function Row({ name, reason, pictures }: Reason) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <div>
      <dt>
        <button
          type="button"
          className={styles.button}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {name}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      </dt>
      <dd id={id} className={`${styles.panel} ${open ? styles.open : ""}`}>
        <div className={styles.clip}>
          <div className={styles.body}>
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
          </div>
        </div>
      </dd>
    </div>
  );
}
