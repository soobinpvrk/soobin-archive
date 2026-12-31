import Image from "next/image";
import { type LifeNode, lifeGraphData } from "@/content/life-graph";
import type { Work, WorkThumb } from "@/data/works";
import styles from "./Tiles.module.css";
import { WorkLink } from "./WorkLink";

const DESIRES = lifeGraphData.filter(
  (node): node is Extract<LifeNode, { kind: "desire" }> => node.kind === "desire",
);

export function Tiles({ works }: { works: Work[] }) {
  return (
    <ul className={styles.tiles} aria-label="작업">
      {works.map((work) => {
        const tile = (
          <>
            <div
              className={`${styles.frame} ${
                work.thumb.kind === "cover" && work.thumb.raised ? styles.raised : ""
              }`}
            >
              <Thumb thumb={work.thumb} />
            </div>
            <div className={styles.caption}>
              <h2>{work.title}</h2>
              <span>{work.date}</span>
            </div>
          </>
        );

        return (
          <li key={work.title}>
            {work.href ? (
              <WorkLink href={work.href} className={styles.link}>
                {tile}
              </WorkLink>
            ) : (
              tile
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Thumb({ thumb }: { thumb: WorkThumb }) {
  switch (thumb.kind) {
    case "cover":
      return (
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
      );
    case "photo":
      return (
        <Image
          src={thumb.src}
          alt={thumb.alt}
          fill
          sizes="(max-width: 760px) 100vw, 33vw"
          className={styles.photo}
          priority
          style={{ objectPosition: thumb.position }}
        />
      );
    case "audio":
      return (
        <div className={styles.audio} role="img" aria-label={thumb.alt}>
          <svg width="18" height="20" viewBox="0 0 18 20">
            <path d="M1 1 L17 10 L1 19 Z" fill="currentColor" />
          </svg>
          <span className={styles.audioLine} />
          <span>{thumb.length}</span>
        </div>
      );
    case "text":
      return <p className={styles.text}>{thumb.text}</p>;
    case "graph":
      return (
        <ul className={styles.graph}>
          {DESIRES.map((node) => (
            <li key={node.title}>
              <span className={`${styles.dot} ${styles[node.status]}`} aria-hidden="true" />
              <span className={styles.desire}>{node.title}</span>
            </li>
          ))}
        </ul>
      );
  }
}
