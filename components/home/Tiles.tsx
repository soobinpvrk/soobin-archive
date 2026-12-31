import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/data/works";
import styles from "./Tiles.module.css";

export function Tiles({ works }: { works: Work[] }) {
  return (
    <ul className={styles.tiles} aria-label="작업">
      {works.map(({ title, date, href, thumb }) => (
        <li key={title}>
          <Link href={href} className={styles.link}>
            <div className={`${styles.frame} ${thumb.raised ? styles.raised : ""}`}>
              <Image
                src={thumb.src}
                alt={thumb.alt}
                width={thumb.width}
                height={thumb.height}
                sizes={
                  thumb.wide ? "(max-width: 760px) 88vw, 30vw" : "(max-width: 760px) 66vw, 22vw"
                }
                className={thumb.wide ? styles.wide : styles.cover}
                priority
              />
            </div>
            <div className={styles.caption}>
              <h2>{title}</h2>
              <span>{date}</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
