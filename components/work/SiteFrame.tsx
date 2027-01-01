"use client";

import styles from "./SiteFrame.module.css";
import { useNarrow } from "./useNarrow";

type Props = {
  src: string;
  title: string;
  /** scaled: 1920x1080으로 띄워 통째로 줄인다. dark: 배경이 검은 사이트 */
  variant: "scaled" | "dark";
};

/** 작업으로 만든 사이트를 띄우는 자리.
    좁은 화면에서는 보기만 하고, 누르면 실제 사이트가 새 탭에서 열린다. */
export function SiteFrame({ src, title, variant }: Props) {
  const narrow = useNarrow();
  return (
    <div className={`${styles.frame} ${styles[variant]}`}>
      <iframe src={src} title={title} inert={narrow} tabIndex={narrow ? -1 : undefined} />
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.cover}
        aria-label={`${title} 사이트, 새 탭에서 열림`}
      />
    </div>
  );
}
