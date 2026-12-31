import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/data/works";
import styles from "./Tiles.module.css";

export function Tiles({ works }: { works: Work[] }) {
  return (
    <ul className={styles.tiles} aria-label="작업">
      {works.map(({ title, date, href, thumb }) => {
        const size = thumb.size ?? (thumb.wide ? 88 : 82);
        /* 칸은 5:4라, 높이 기준인 표지의 너비는 많아야 칸 너비의 0.8배다. */
        const width = thumb.wide ? size : size * 0.8;
        return (
          <li key={title}>
            <Link href={href} className={styles.link}>
              <div className={`${styles.frame} ${thumb.raised ? styles.raised : ""}`}>
                <Image
                  src={thumb.src}
                  alt={thumb.alt}
                  width={thumb.width}
                  height={thumb.height}
                  sizes={`(max-width: 760px) ${Math.ceil(width)}vw, ${Math.ceil(width / 3)}vw`}
                  className={thumb.wide ? styles.wide : styles.cover}
                  style={thumb.wide ? { width: `${size}%` } : { height: `${size}%` }}
                  priority
                />
              </div>
              <div className={styles.caption}>
                <h2>{title}</h2>
                <span>{date}</span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
