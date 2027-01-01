"use client";

import Image from "next/image";
import styles from "./SiteFrame.module.css";
import { useNarrow } from "./useNarrow";

type Props = {
  src: string;
  title: string;
  /** 배경이 검은 사이트. 넓은 화면에서 줄이지 않고 상자 크기대로 띄운다. */
  dark?: boolean;
  /** 좁은 화면에서 사이트 대신 보여줄 그림 */
  poster?: { src: string; width: number; height: number };
};

/** 작업으로 만든 사이트를 띄우는 자리.
    좁은 화면에서는 보기만 하고, 누르면 실제 사이트가 새 탭에서 열린다. */
export function SiteFrame({ src, title, dark = false, poster }: Props) {
  const narrow = useNarrow();
  /* 그림으로 대신하는 사이트는 넓은 화면인 것을 안 뒤에야 불러온다. */
  const framed = !poster || narrow === false;
  return (
    <div className={`${styles.frame} ${dark ? styles.dark : ""}`} data-site>
      {framed && (
        <iframe src={src} title={title} inert={narrow} tabIndex={narrow ? -1 : undefined} />
      )}
      {poster && (
        <Image
          src={poster.src}
          width={poster.width}
          height={poster.height}
          alt=""
          sizes="100vw"
          className={styles.poster}
        />
      )}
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
