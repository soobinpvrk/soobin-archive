"use client";

import { type FocusEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { FILTER_KEYS, type FilterKey, type Filters, filterOptions } from "@/data/works";
import styles from "./Header.module.css";

type Props = {
  filters: Filters;
  onPick: (key: FilterKey, value?: string) => void;
  onHome: () => void;
};

export function Header({ filters, onPick, onHome }: Props) {
  /* 선택지가 펼쳐진 칸. 한 번에 하나만 열린다. */
  const [openKey, setOpenKey] = useState<FilterKey | null>(null);
  /* 좁은 화면에서 menu를 눌러 네 칸을 펼쳤는지 */
  const [menuOpen, setMenuOpen] = useState(false);
  const cells = useRef<Partial<Record<FilterKey, HTMLDivElement | null>>>({});
  const menuButton = useRef<HTMLButtonElement>(null);

  const nameButton = (key: FilterKey) =>
    cells.current[key]?.querySelector<HTMLButtonElement>("button") ?? null;
  const optionButtons = (key: FilterKey) =>
    Array.from(
      cells.current[key]?.querySelectorAll<HTMLButtonElement>("[data-option]") ?? [],
    );

  useEffect(() => {
    if (!openKey) return;
    const key = openKey;
    function onPointerDown(e: PointerEvent) {
      if (!cells.current[key]?.contains(e.target as Node)) setOpenKey(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openKey]);

  /* Esc는 펼친 선택지를 먼저 닫고, 없으면 좁은 화면의 menu를 닫는다. */
  useEffect(() => {
    if (!openKey && !menuOpen) return;
    function onKeyDown(e: globalThis.KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (openKey) {
        nameButton(openKey)?.focus();
        setOpenKey(null);
      } else {
        menuButton.current?.focus();
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openKey, menuOpen]);

  /* 화살표 위아래로 칸 이름과 선택지 사이를 옮겨 다닌다. */
  function onCellKeyDown(e: KeyboardEvent, key: FilterKey) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;

    if (openKey !== key) {
      if (e.key !== "ArrowDown") return;
      e.preventDefault();
      setOpenKey(key);
      requestAnimationFrame(() => optionButtons(key)[0]?.focus());
      return;
    }

    e.preventDefault();
    const options = optionButtons(key);
    const current = options.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "Home") options[0]?.focus();
    else if (e.key === "End") options[options.length - 1]?.focus();
    else if (e.key === "ArrowDown") options[(current + 1) % options.length]?.focus();
    else if (current <= 0) nameButton(key)?.focus();
    else options[current - 1].focus();
  }

  /* Tab으로 칸을 벗어나면 닫는다. */
  function onCellBlur(e: FocusEvent, key: FilterKey) {
    if (openKey !== key || !e.relatedTarget) return;
    if (!cells.current[key]?.contains(e.relatedTarget as Node)) setOpenKey(null);
  }

  function choose(key: FilterKey, value?: string) {
    nameButton(key)?.focus();
    onPick(key, value);
    setOpenKey(null);
  }

  return (
    <>
      <header className={styles.header}>
        <button
          type="button"
          className={`${styles.cell} ${styles.home}`}
          onClick={onHome}
          aria-label="박수빈, 처음으로"
        >
          <span lang="ko-Hani">朴琇彬</span>
        </button>

        <button
          ref={menuButton}
          type="button"
          className={`${styles.cell} ${styles.menu}`}
          aria-expanded={menuOpen}
          aria-controls="works-filters"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setOpenKey(null);
          }}
        >
          menu
        </button>

        <div
          id="works-filters"
          role="group"
          aria-label="작업 조건"
          className={`${styles.filters} ${menuOpen ? styles.filtersOpen : ""}`}
        >
          {FILTER_KEYS.map((key) => {
            const picked = filters[key];
            const isOpen = openKey === key;
            return (
              <div
                key={key}
                ref={(el) => {
                  cells.current[key] = el;
                }}
                className={styles.filter}
                onKeyDown={(e) => onCellKeyDown(e, key)}
                onBlur={(e) => onCellBlur(e, key)}
              >
                <button
                  type="button"
                  className={styles.name}
                  aria-expanded={isOpen}
                  aria-controls={`works-filter-${key}`}
                  aria-label={picked ? `${key}: ${picked}` : undefined}
                  onClick={() => setOpenKey(isOpen ? null : key)}
                >
                  {picked ?? key}
                </button>
                {picked && (
                  <button
                    type="button"
                    className={styles.clear}
                    aria-label={`${key} 조건 지우기`}
                    onClick={() => choose(key)}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M1 1 L11 11 M11 1 L1 11" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </button>
                )}
                <div id={`works-filter-${key}`} className={styles.options} hidden={!isOpen}>
                  {isOpen &&
                    filterOptions(filters, key).map((option) => (
                      <button
                        key={option}
                        type="button"
                        data-option
                        className={styles.option}
                        aria-pressed={option === picked}
                        onClick={() => choose(key, option === picked ? undefined : option)}
                      >
                        {option}
                      </button>
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </header>
      {/* 고정된 헤더가 차지할 자리. 좁은 화면에서 menu를 펼치면 함께 늘어난다. */}
      <div className={`${styles.space} ${menuOpen ? styles.spaceOpen : ""}`} />
    </>
  );
}
