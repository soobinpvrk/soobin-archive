"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { Work, WorkPeek, WorkThumb } from "@/data/works";
import styles from "./Tiles.module.css";

const MOUSE = "(hover: hover) and (pointer: fine)";

function useMouse() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(MOUSE);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(MOUSE).matches,
    () => false,
  );
}

/** 칸 안에서의 크기. wide는 칸 너비, 나머지는 칸 높이를 기준으로 한다. */
function fit({ wide, size = wide ? 88 : 82 }: WorkThumb | WorkPeek, ratio: number) {
  /* 칸은 5:4라, 높이 기준인 그림의 너비는 칸 너비의 0.8배에 비율을 곱한 만큼이다. */
  const width = wide ? size : size * 0.8 * Math.max(ratio, 1);
  return {
    sizes: `(max-width: 760px) ${Math.ceil(width)}vw, ${Math.ceil(width / 3)}vw`,
    className: wide ? styles.wide : styles.cover,
    style: wide ? { width: `${size}%` } : { height: `${size}%` },
  };
}

export function Tiles({ works }: { works: Work[] }) {
  const mouse = useMouse();
  /** 다 뜬 표지 */
  const [loaded, setLoaded] = useState<string[]>([]);
  const ready = mouse && works.every(({ thumb }) => loaded.includes(thumb.src));

  return (
    <ul className={styles.tiles} aria-label="작업">
      {works.map((work) => (
        <li key={work.title}>
          <Tile
            work={work}
            peeking={ready}
            onLoad={() => setLoaded((all) => [...all, work.thumb.src])}
          />
        </li>
      ))}
    </ul>
  );
}

type TileProps = {
  work: Work;
  /** 다른 면을 불러와도 되는지. 마우스를 쓰는 기기에서 표지가 모두 뜬 다음이다. */
  peeking: boolean;
  onLoad: () => void;
};

function Tile({ work: { title, date, href, thumb, peek }, peeking, onLoad }: TileProps) {
  /** 다 뜬 다른 면의 그림 수. 모두 뜨기 전에는 표지를 그대로 둔다. */
  const [count, setCount] = useState(0);
  const swap = peeking && count >= peek.images.length;

  return (
    <Link href={href} className={`${styles.link} ${swap ? styles.swap : ""}`}>
      <div className={`${styles.frame} ${thumb.raised ? styles.raised : ""}`}>
        <Image
          src={thumb.src}
          alt={thumb.alt}
          width={thumb.width}
          height={thumb.height}
          {...fit(thumb, thumb.width / thumb.height)}
          onLoad={onLoad}
          onError={onLoad}
          priority
        />
        {peeking && (
          <div className={styles.peek}>
            {peek.images.map((image) => (
              <Image
                key={image.src}
                {...image}
                alt=""
                {...fit(peek, image.width / image.height)}
                loading="eager"
                onLoad={() => setCount((n) => n + 1)}
              />
            ))}
          </div>
        )}
      </div>
      <div className={styles.caption}>
        <h2>{title}</h2>
        <span>{date}</span>
      </div>
    </Link>
  );
}
