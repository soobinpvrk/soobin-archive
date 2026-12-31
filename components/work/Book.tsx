"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./Book.module.css";

type Props = {
  title: string;
  /** 앞표지, 펼친 면들, 뒤표지 순서 */
  pages: { src: string; width: number; height: number }[];
};

/** 한 장씩 넘겨 보는 책. 왼쪽 절반은 이전, 오른쪽 절반은 다음이다. */
export function Book({ title, pages }: Props) {
  const [index, setIndex] = useState(0);
  const last = pages.length - 1;

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(i - 1, 0));
      else if (e.key === "ArrowRight") setIndex((i) => Math.min(i + 1, last));
      else return;
      e.preventDefault();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [last]);

  const name = (i: number) =>
    i === 0 ? "앞표지" : i === last ? "뒤표지" : `펼친 면 ${i + 1} / ${pages.length}`;

  return (
    <>
      <div className={styles.book}>
        {/* 앞뒤 장을 미리 불러와 넘길 때 비지 않게 한다. */}
        {pages.map(
          (page, i) =>
            Math.abs(i - index) <= 1 && (
              <Image
                key={page.src}
                src={page.src}
                width={page.width}
                height={page.height}
                sizes="(max-width: 760px) 100vw, 104vh"
                alt={`${title} ${name(i)}`}
                className={`${styles.page} ${i === index ? "" : styles.waiting}`}
                priority
              />
            ),
        )}
        <button
          type="button"
          className={styles.half}
          aria-label="이전 장"
          aria-disabled={index === 0}
          onClick={() => setIndex(Math.max(index - 1, 0))}
        />
        <button
          type="button"
          className={styles.half}
          aria-label="다음 장"
          aria-disabled={index === last}
          onClick={() => setIndex(Math.min(index + 1, last))}
        />
      </div>
      <p className={styles.count} aria-live="polite">
        {index + 1} / {pages.length}
      </p>
    </>
  );
}
