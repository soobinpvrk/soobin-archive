"use client";

import { useRouter } from "next/navigation";
import {
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { getWork, nextWork, prevWork } from "@/data/works";
import styles from "./Stage.module.css";

type Side = "prev" | "next";

type Props = {
  /** 이 작업의 주소 */
  href: string;
  /** 바로 아래에 설명 칸이 오는지 */
  toNotes?: boolean;
  /** 책의 쪽을 넘긴다. 넘길 쪽이 없는 끝에서는 비워 두면 옆 작업으로 간다. */
  onPrev?: () => void;
  onNext?: () => void;
  children: ReactNode;
};

/** 구역 안에서도 기본 커서를 쓰고 스스로 눌리는 것 */
const OWN = "a, button[aria-expanded]";
/** 펼쳐진 헤더의 메뉴와 목록, 책의 목차 */
const OPENED = 'header [aria-expanded="true"], [aria-controls="book-toc"][aria-expanded="true"]';

/** 구역 위의 마우스 자리. 작업을 옮긴 뒤 움직이지 않아도 화살표를 그리는 데 쓴다. */
let mouse: { x: number; y: number } | null = null;
/** 화살표로 작업을 옮기는 중인지 */
let moving = false;

function sideAt(stage: Element, target: Element | null, x: number): Side | null {
  if (!target || !stage.contains(target) || target.closest(OWN)) return null;
  /* 사이트를 띄운 작업에서는 그 양옆만 쓴다. */
  const frame = stage.querySelector("iframe")?.getBoundingClientRect();
  if (frame && x >= frame.left && x <= frame.right) return null;
  return x < document.documentElement.clientWidth / 2 ? "prev" : "next";
}

/** 그림이 놓이는 구역. 왼쪽 절반은 이전, 오른쪽 절반은 다음이다. */
export function Stage({ href, toNotes, onPrev, onNext, children }: Props) {
  const router = useRouter();
  const stage = useRef<HTMLDivElement>(null);
  const arrow = useRef<SVGSVGElement>(null);
  /** 마우스로 누르기 시작했는지. 손가락과 키보드는 안의 버튼이 받는다. */
  const pressed = useRef(false);
  const [side, setSide] = useState<Side | null>(null);

  function step(to: Side, turnOnly = false) {
    const turn = to === "prev" ? onPrev : onNext;
    if (turn) {
      turn();
      return;
    }
    const work = getWork(href);
    if (!work || turnOnly || moving) return;
    moving = true;
    router.push((to === "prev" ? prevWork : nextWork)(work).href, { scroll: false });
  }

  /** 화살표의 가운데를 마우스 자리에 놓는다. */
  const point = useCallback((target: Element | null, x: number, y: number) => {
    if (!stage.current) return;
    if (arrow.current) {
      arrow.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    }
    setSide(sideAt(stage.current, target, x));
  }, []);

  function onPointer(e: PointerEvent) {
    if (e.pointerType !== "mouse") return;
    mouse = { x: e.clientX, y: e.clientY };
    point(e.target as Element, e.clientX, e.clientY);
  }

  function onPointerLeave() {
    mouse = null;
    setSide(null);
  }

  /* 마우스로 누른 것은 안의 버튼보다 먼저 받는다. */
  function onClick(e: MouseEvent) {
    const byMouse = pressed.current;
    pressed.current = false;
    if (!byMouse || !stage.current) return;
    const to = sideAt(stage.current, e.target as Element, e.clientX);
    if (!to) return;
    e.stopPropagation();
    step(to);
  }

  useEffect(() => {
    if (moving) window.scrollTo(0, 0);
    moving = false;
    const frame = requestAnimationFrame(() => {
      if (mouse) point(document.elementFromPoint(mouse.x, mouse.y), mouse.x, mouse.y);
    });
    return () => cancelAnimationFrame(frame);
  }, [point]);

  /* 쪽이 바뀔 때마다 새로 건다. */
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (document.querySelector(OPENED)) return;
      e.preventDefault();
      /* 누르고 있으면 쪽만 넘기고 작업은 옮기지 않는다. */
      step(e.key === "ArrowLeft" ? "prev" : "next", e.repeat);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <>
      <div
        ref={stage}
        className={`${styles.stage} ${toNotes ? styles.toNotes : ""} ${side ? styles.pointing : ""}`}
        onPointerOver={onPointer}
        onPointerMove={onPointer}
        onPointerLeave={onPointerLeave}
        onPointerDownCapture={(e) => {
          /* 펼친 목록을 닫으려고 누른 것이면 움직이지 않는다. */
          pressed.current = e.pointerType === "mouse" && !document.querySelector(OPENED);
        }}
        onClickCapture={onClick}
      >
        {children}
      </div>
      <svg
        ref={arrow}
        className={`${styles.arrow} ${side ? styles.shown : ""}`}
        width="36"
        height="27"
        viewBox="0 0 36 27"
        aria-hidden="true"
      >
        <path
          d={
            side === "prev"
              ? "M35 13.5 H2 M13 2.5 L2 13.5 L13 24.5"
              : "M1 13.5 H34 M23 2.5 L34 13.5 L23 24.5"
          }
        />
      </svg>
    </>
  );
}
