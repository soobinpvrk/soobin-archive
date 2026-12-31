"use client";

import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import styles from "./Book.module.css";
import { Side, type SideLayers, Waiting } from "./BookSide";
import { Stage } from "./Stage";

/** 한 번에 보이는 면. 한쪽만 있으면 책이 가운데로 온다. */
export type Face = {
  /** 이 면이 시작하는 쪽. 목차와 화면 폭이 바뀔 때 자리를 찾는 데 쓴다. */
  page: number;
  /** 책 아래에 적는 쪽 번호 */
  label: string;
  /** 쪽 번호만으로 구분되지 않는 면을 화면 읽기 프로그램에 들려줄 이름 */
  name?: string;
  left?: SideLayers;
  right?: SideLayers;
  /** 다음 면으로 갈 때 넘어가는 종이. 없으면 이 면의 오른쪽과 다음 면의 왼쪽이다. */
  leaf?: {
    front: SideLayers;
    back: SideLayers;
    /** 종이가 놓일 자리가 없어 흐려지며 사라지는 쪽 */
    fade?: "before" | "after";
  };
};

export type Chapter = { title: string; number: string; page: number; folio: string };

type Props = {
  /** 이 책의 주소 */
  href: string;
  /** 앞표지, 펼친 면들, 뒤표지 순서 */
  faces: Face[];
  /** 펼친 면의 가로세로 비율 */
  ratio: number;
  /** 760px 이하에서 대신 쓰는 면 */
  narrowFaces?: Face[];
  /** 760px 이하에서 한 쪽씩 볼 때 그 쪽의 비율. 이때 면은 오른쪽만 쓴다. */
  narrowRatio?: number;
  chapters?: Chapter[];
};

/** 넘어가는 중인 두 면. 화면 폭이 바뀌어 면이 달라지면 버린다. */
type Turn = { faces: Face[]; from: number; to: number };

/** 종이 한 장이 넘어가는 시간 */
const DURATION = 750;

const ease = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2);

/** 책을 옮겨 책등이나 한 장짜리 표지를 가운데에 놓는 거리(%) */
const shiftOf = ({ left, right }: Face) => (left && right ? 0 : right ? -25 : 25);

const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

/** 넘겨 보는 책. 왼쪽 절반은 이전, 오른쪽 절반은 다음이다. 마우스와 좌우 키는 Stage가 받는다. */
export function Book({
  href,
  faces: wideFaces,
  ratio,
  narrowFaces,
  narrowRatio,
  chapters,
}: Props) {
  const narrow = useNarrow();
  const faces = narrow && narrowFaces ? narrowFaces : wideFaces;
  const [page, setPage] = useState(wideFaces[0].page);
  const [tocOpen, setTocOpen] = useState(false);
  const [turn, setTurn] = useState<Turn | null>(null);
  /** 한 번 펼친 쪽. 되돌아갈 때 다시 부르지 않게 그림을 들고 있는다. */
  const [seen, setSeen] = useState<number[]>([]);
  const spread = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const tocButton = useRef<HTMLButtonElement>(null);
  const toc = useRef<HTMLOListElement>(null);

  const indexOf = (target: number) =>
    Math.max(faces.findLastIndex((face) => face.page <= target), 0);
  const index = indexOf(page);
  const last = faces.length - 1;
  const face = faces[index];
  const lastPage = faces[index + 1] ? faces[index + 1].page - 1 : face.page;
  const chapter = chapters?.findLastIndex((c) => c.page <= lastPage);

  const prevPage = faces[Math.max(index - 1, 0)].page;
  const nextPage = faces[Math.min(index + 1, last)].page;

  /* 목차는 책 아래에 펼쳐지므로, 화면 밖이면 보이는 곳까지 내린다. */
  useEffect(() => {
    if (tocOpen) toc.current?.scrollIntoView({ block: "nearest" });
  }, [tocOpen]);

  const single = narrow && narrowRatio !== undefined;
  const turning = turn?.faces === faces ? turn : null;
  const before = turning ? faces[Math.min(turning.from, turning.to)] : face;
  const after = turning ? faces[Math.max(turning.from, turning.to)] : face;
  const leaf = turning && {
    front: before.right,
    back: single ? undefined : after.left,
    fade: undefined,
    /* 목차로 여러 장을 건너뛸 때는 두 면의 종이로 한 번만 넘긴다. */
    ...(Math.abs(turning.to - turning.from) === 1 ? before.leaf : undefined),
  };
  const fade = leaf?.fade;

  /* 넘어가는 종이와 책의 자리, 그림자를 한 프레임씩 그린다. */
  useLayoutEffect(() => {
    const book = spread.current;
    if (!turning || !book) return;
    const forward = turning.to > turning.from;
    const [x0, x1] = [shiftOf(before), shiftOf(after)];
    const find = (name: string) => book.querySelector<HTMLElement>(`[data-part="${name}"]`);
    const sheet = find("sheet");
    const [front, back] = [find("front"), find("back")];
    const shades = [
      { side: find("left"), strength: (p: number) => p * 0.3 },
      { side: find("right"), strength: (p: number) => (1 - p) * 0.3 },
      { side: front, strength: () => 0.22 },
      { side: back, strength: () => 0.12 },
    ];

    let frame = 0;
    const start = performance.now();
    function draw(now: number) {
      const passed = Math.min(1, Math.max(0, now - start) / DURATION);
      const p = forward ? ease(passed) : 1 - ease(passed);
      const lift = Math.sin(p * Math.PI);
      book!.style.setProperty("--shift", `${x0 + (x1 - x0) * p}%`);
      /* 한 쪽씩 볼 때는 뒷면이 없어 옆으로 서면서 사라진다. */
      if (sheet) sheet.style.transform = `rotateY(${(single ? -90 : -180) * p}deg)`;
      for (const { side, strength } of shades) {
        side?.style.setProperty("--shade", String(lift * strength(p)));
      }
      if (fade) {
        const opacity = String(fade === "after" ? 1 - p : p);
        if (front) front.style.opacity = opacity;
        if (back) back.style.opacity = opacity;
      }
      if (passed < 1) frame = requestAnimationFrame(draw);
      else setTurn(null);
    }
    draw(start);
    return () => cancelAnimationFrame(frame);
  }, [turning, before, after, single, fade]);

  /** 한 쪽씩 볼 때, 책과 쪽 번호가 화면에 다 보이지 않으면 고정된 헤더 아래로 맞춘다. */
  function keepInView() {
    const top = spread.current?.getBoundingClientRect().top;
    const bottom = bar.current?.getBoundingClientRect().bottom;
    const header = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
    if (top === undefined || bottom === undefined) return;
    if (top >= header && bottom <= window.innerHeight) return;
    window.scrollTo({
      top: window.scrollY + top - header - 12,
      behavior: prefersStill() ? "auto" : "smooth",
    });
  }

  /** 넘어가는 중이면 그 자리에서 끝내고 새로 넘긴다. */
  function turnTo(target: number) {
    const to = indexOf(target);
    setPage(target);
    /* 목차가 접힌 뒤의 자리를 잰다. */
    if (single) requestAnimationFrame(keepInView);
    if (to === index) return;
    if (!seen.includes(face.page)) setSeen([...seen, face.page]);
    setTurn(prefersStill() ? null : { faces, from: index, to });
  }

  /* 앞뒤 세 면과 이미 본 면, 목차를 펼치면 거기서 갈 수 있는 면까지 미리 불러온다. */
  const targets = tocOpen ? (chapters ?? []).map((c) => indexOf(c.page)) : [];
  const waiting = faces.filter(
    ({ page: at }, i) =>
      Math.abs(i - index) <= 3 || targets.includes(i) || seen.includes(at),
  );

  function openChapter(target: number) {
    turnTo(target);
    setTocOpen(false);
    tocButton.current?.focus({ preventScroll: true });
    if (!single) window.scrollTo(0, 0);
  }

  const ratios = {
    "--ratio": ratio,
    "--ratio-narrow": narrowRatio ?? ratio,
  } as CSSProperties;

  return (
    <>
      <Stage
        href={href}
        onPrev={index > 0 ? () => turnTo(prevPage) : undefined}
        onNext={index < last ? () => turnTo(nextPage) : undefined}
      >
        <div className={`${styles.book} ${narrowRatio ? styles.single : ""}`} style={ratios}>
          <Waiting faces={waiting} />
          <div
            ref={spread}
            className={`${styles.spread} ${turning ? styles.turning : ""}`}
            style={{ "--shift": `${shiftOf(face)}%` } as CSSProperties}
          >
            {before.left && !single && (
              <Side key={`left-${before.page}`} part="left" layers={before.left} />
            )}
            {after.right && (
              <Side key={`right-${after.page}`} part="right" layers={after.right} />
            )}
            {leaf && (
              <div
                key={`sheet-${before.page}-${after.page}`}
                className={styles.sheet}
                data-part="sheet"
                aria-hidden="true"
              >
                {leaf.front && <Side part="front" layers={leaf.front} />}
                {leaf.back && <Side part="back" layers={leaf.back} />}
              </div>
            )}
          </div>
          <button
            type="button"
            className={styles.half}
            aria-label="이전 장"
            aria-disabled={index === 0}
            onClick={() => turnTo(prevPage)}
          />
          <button
            type="button"
            className={styles.half}
            aria-label="다음 장"
            aria-disabled={index === last}
            onClick={() => turnTo(nextPage)}
          />
        </div>

        <div ref={bar} className={styles.bar}>
          <p className={styles.label} aria-live="polite">
            <span aria-hidden={face.name ? "true" : undefined}>{face.label}</span>
            {face.name && (
              <span className={styles.spoken}>{`${face.name}, ${face.label}`}</span>
            )}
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
      </Stage>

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
