"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./Book.module.css";

export type Sheet = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** 검은 배경과 구분할 테두리 */
  outlined?: boolean;
};

/** 한 번에 보이는 면. 그림 한 장이거나 나란히 놓은 두 쪽이다. */
export type Face = {
  /** 이 면이 시작하는 쪽. 목차와 화면 폭이 바뀔 때 자리를 찾는 데 쓴다. */
  page: number;
  sheets: Sheet[];
  /** 책 아래에 적는 쪽 번호 */
  label: string;
  /** 책과 쪽 번호 사이의 한 줄 */
  note?: string;
};

export type Chapter = { title: string; number: string; page: number; folio: string };

type Props = {
  /** 앞표지, 펼친 면들, 뒤표지 순서 */
  faces: Face[];
  /** 760px 이하에서 대신 쓰는 한 쪽씩의 면 */
  narrowFaces?: Face[];
  chapters?: Chapter[];
};

const NARROW = "(max-width: 760px)";

function useNarrow() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(NARROW);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(NARROW).matches,
    () => false,
  );
}

/** 펼친 면의 가로세로 비율 */
function ratioOf(faces: Face[]) {
  return Math.max(
    ...faces.map(({ sheets }) => sheets.reduce((sum, s) => sum + s.width / s.height, 0)),
  );
}

/** 넘겨 보는 책. 왼쪽 절반은 이전, 오른쪽 절반은 다음이다. */
export function Book({ faces: wideFaces, narrowFaces, chapters }: Props) {
  const narrow = useNarrow();
  const faces = narrow && narrowFaces ? narrowFaces : wideFaces;
  const [page, setPage] = useState(wideFaces[0].page);
  const [tocOpen, setTocOpen] = useState(false);
  const tocButton = useRef<HTMLButtonElement>(null);
  const toc = useRef<HTMLOListElement>(null);

  const index = Math.max(faces.findLastIndex((face) => face.page <= page), 0);
  const last = faces.length - 1;
  const face = faces[index];
  const lastPage = faces[index + 1] ? faces[index + 1].page - 1 : face.page;
  const chapter = chapters?.findLastIndex((c) => c.page <= lastPage);

  const prevPage = faces[Math.max(index - 1, 0)].page;
  const nextPage = faces[Math.min(index + 1, last)].page;

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (e.key === "ArrowLeft") setPage(prevPage);
      else if (e.key === "ArrowRight") setPage(nextPage);
      else return;
      e.preventDefault();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prevPage, nextPage]);

  /* 목차는 책 아래에 펼쳐지므로, 화면 밖이면 보이는 곳까지 내린다. */
  useEffect(() => {
    if (tocOpen) toc.current?.scrollIntoView({ block: "nearest" });
  }, [tocOpen]);

  function openChapter(target: number) {
    setPage(target);
    setTocOpen(false);
    tocButton.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  const ratios = {
    "--ratio": ratioOf(wideFaces),
    "--ratio-narrow": ratioOf(narrowFaces ?? wideFaces),
  } as CSSProperties;

  return (
    <>
      <div className={`${styles.book} ${narrowFaces ? styles.single : ""}`} style={ratios}>
        {/* 앞뒤 면을 미리 불러와 넘길 때 비지 않게 한다. */}
        {faces.map(
          ({ page: key, sheets }, i) =>
            Math.abs(i - index) <= 1 && (
              <div key={key} className={`${styles.face} ${i === index ? "" : styles.waiting}`}>
                {sheets.map(({ outlined, ...sheet }) => (
                  <Image
                    key={sheet.src}
                    {...sheet}
                    alt={sheet.alt}
                    sizes={
                      sheet.width > sheet.height
                        ? "(max-width: 760px) 100vw, 104vh"
                        : "(max-width: 760px) 100vw, 52vh"
                    }
                    className={outlined ? styles.outlined : undefined}
                    priority
                  />
                ))}
              </div>
            ),
        )}
        <button
          type="button"
          className={styles.half}
          aria-label="이전 장"
          aria-disabled={index === 0}
          onClick={() => setPage(prevPage)}
        />
        <button
          type="button"
          className={styles.half}
          aria-label="다음 장"
          aria-disabled={index === last}
          onClick={() => setPage(nextPage)}
        />
      </div>

      {face.note && (
        <div className={styles.notes}>
          <p aria-live="polite">{face.note}</p>
          {/* 가장 긴 줄의 높이로 자리를 잡아 두어 아래 내용이 움직이지 않는다. */}
          {faces.map(({ page: key, note }) => (
            <p key={key} className={styles.waiting} aria-hidden="true">
              {note}
            </p>
          ))}
        </div>
      )}

      <div className={styles.bar}>
        <p className={styles.label} aria-live="polite">
          {face.label}
        </p>
        {chapters && (
          <button
            ref={tocButton}
            type="button"
            className={styles.tocButton}
            aria-expanded={tocOpen}
            aria-controls="book-toc"
            onClick={() => setTocOpen(!tocOpen)}
          >
            목차
          </button>
        )}
      </div>

      {chapters && (
        <ol ref={toc} id="book-toc" className={styles.toc} aria-label="목차" hidden={!tocOpen}>
          {chapters.map((c, i) => (
            <li key={c.page}>
              <button
                type="button"
                className={styles.chapter}
                aria-current={i === chapter ? "true" : undefined}
                onClick={() => openChapter(c.page)}
              >
                <span>{c.number}</span>
                <span>{c.title}</span>
                <span>{c.folio}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
