"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import styles from "./Intro.module.css";

const HELLO = "안녕하세요";
const LINE_1 = "아직 뭐가 될런지 모르겠지만";
const LINE_2 = "일단 남겨볼게요";

const BLINK = 1100;
const KEY = 55;

type Frame = {
  top: string;
  bottom: string;
  /** 커서가 있는 줄 */
  line: 1 | 2;
  /** 다음 장면까지의 시간(ms) */
  ms: number;
  /** 커서가 깜빡이는 장면. 치거나 지우는 동안에는 켜져 있다. */
  blink?: boolean;
};

/** 한글을 자판으로 치듯 초성, 중성, 종성 순으로 쌓은 문자열들 */
function keystrokes(text: string): string[] {
  const initials = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
  const steps: string[] = [];
  let done = "";
  for (const ch of text) {
    const code = ch.charCodeAt(0) - 0xac00;
    if (code >= 0 && code < 11172) {
      const final = code % 28;
      steps.push(done + initials[Math.floor(code / 588)]);
      steps.push(done + String.fromCharCode(0xac00 + code - final));
      if (final) steps.push(done + ch);
    } else {
      steps.push(done + ch);
    }
    done += ch;
  }
  return steps;
}

function buildFrames(): Frame[] {
  const frames: Frame[] = [
    { top: HELLO, bottom: "저는", line: 2, ms: BLINK * 3, blink: true },
    { top: HELLO, bottom: "저", line: 2, ms: 110 },
    { top: HELLO, bottom: "", line: 2, ms: 160 },
  ];
  for (let k = HELLO.length - 1; k > 0; k--) {
    frames.push({ top: HELLO.slice(0, k), bottom: "", line: 1, ms: 90 });
  }
  frames.push({ top: "", bottom: "", line: 1, ms: 900, blink: true });

  const first = keystrokes(LINE_1);
  first.forEach((top, i) =>
    frames.push({ top, bottom: "", line: 1, ms: i === first.length - 1 ? 500 : KEY }),
  );
  keystrokes(LINE_2).forEach((bottom) =>
    frames.push({ top: LINE_1, bottom, line: 2, ms: KEY }),
  );
  frames[frames.length - 1].blink = true;
  return frames;
}

const FRAMES = buildFrames();
const LAST = FRAMES.length - 1;

/* 한 번 끝까지 봤거나 건너뛰었으면 다시 치지 않는다. 새로고침하면 처음부터다. */
let played = false;

const useBrowserLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

type Props = {
  /** 도입이 화면에 보이는 중인지 */
  active: boolean;
  onOpen: () => void;
};

export function Intro({ active, onOpen }: Props) {
  const [index, setIndex] = useState(() => (played ? LAST : 0));
  /* 첫 장면의 깜빡임을 타이머와 함께 시작해 정확히 세 번이 되게 한다. */
  const [started, setStarted] = useState(false);

  useBrowserLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIndex(LAST);
    }
    setStarted(true);
  }, []);

  useEffect(() => {
    if (!started) return;
    if (index === LAST) {
      played = true;
      return;
    }
    if (!active) return;
    const timer = window.setTimeout(() => setIndex(index + 1), FRAMES[index].ms);
    return () => window.clearTimeout(timer);
  }, [active, index, started]);

  /* 목록이 열리면 도입은 끝난 것으로 친다. 돌아왔을 때 완성된 문장이 보인다. */
  useEffect(() => {
    if (!active) setIndex(LAST);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Enter" && e.key !== " ") return;
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      onOpen();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, onOpen]);

  const frame = FRAMES[index];
  const cursor = (
    <span
      className={`${styles.cursor} ${frame.blink && started ? styles.blinking : ""}`}
      aria-hidden="true"
    />
  );

  return (
    <div className={styles.intro}>
      <h1
        className={styles.lines}
        data-first={index === 0 || undefined}
        aria-label={`${LINE_1} ${LINE_2}`}
      >
        <span aria-hidden="true">
          {frame.top}
          {frame.line === 1 && cursor}
        </span>
        <span aria-hidden="true">
          {frame.bottom}
          {frame.line === 2 && cursor}
        </span>
      </h1>
      {index === LAST && (
        <p className={styles.hint} aria-hidden="true">
          아무 곳이나 누르기
        </p>
      )}
      <button
        type="button"
        className={styles.open}
        onClick={onOpen}
        aria-label="남긴 작업 보기"
      />
    </div>
  );
}
