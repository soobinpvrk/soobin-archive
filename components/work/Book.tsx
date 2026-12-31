"use client";

import Image from "next/image";
import {
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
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
  /** 마우스가 올라가 있는 절반 */
  const [side, setSide] = useState<"prev" | "next" | null>(null);
  const arrow = useRef<SVGSVGElement>(null);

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

  /* 넘길 면이 없는 쪽에서는 화살표 대신 기본 커서를 둔다. */
  const pointing =
    (side === "prev" && index > 0) || (side === "next" && index < last) ? side : null;

  /** 화살표의 가운데를 마우스 자리에 놓는다. */
  function point(e: PointerEvent, to: "prev" | "next") {
    if (e.pointerType !== "mouse") return;
    if (arrow.current) {
      arrow.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    }
    setSide(to);
  }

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
          className={`${styles.half} ${pointing === "prev" ? styles.pointing : ""}`}
          aria-label="이전 장"
          aria-disabled={index === 0}
          onPointerEnter={(e) => point(e, "prev")}
          onPointerMove={(e) => point(e, "prev")}
          onPointerLeave={() => setSide(null)}
          onClick={() => setPage(prevPage)}
        />
        <button
          type="button"
          className={`${styles.half} ${pointing === "next" ? styles.pointing : ""}`}
          aria-label="다음 장"
          aria-disabled={index === last}
          onPointerEnter={(e) => point(e, "next")}
          onPointerMove={(e) => point(e, "next")}
          onPointerLeave={() => setSide(null)}
          onClick={() => setPage(nextPage)}
        />
        <svg
          ref={arrow}
          className={`${styles.arrow} ${pointing ? "" : styles.waiting}`}
          width="36"
          height="27"
          viewBox="0 0 36 27"
          aria-hidden="true"
        >
          <path
            d={
              pointing === "prev"
                ? "M35 13.5 H2 M13 2.5 L2 13.5 L13 24.5"
                : "M1 13.5 H34 M23 2.5 L34 13.5 L23 24.5"
            }
          />
        </svg>
      </div>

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
