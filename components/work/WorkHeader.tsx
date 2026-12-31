"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Header } from "@/components/home/Header";
import { kept } from "@/components/home/view";
import { type FilterKey, type Filters, filterWorks, getWork, neighbors } from "@/data/works";
import styles from "./WorkHeader.module.css";

/** 상세 화면의 헤더. 메인과 같은 헤더에 작업의 정보 줄을 붙인다. */
export function WorkHeader({ href }: { href: string }) {
  const router = useRouter();
  const [filters, setFilters] = useState<Filters>(kept.filters);
  const work = getWork(href);
  if (!work) return null;
  const { prev, next } = neighbors(work);

  function openMain(picked: Filters) {
    kept.filters = picked;
    kept.scrollY = 0;
    router.push("/#works");
  }

  /* 조건을 고르면 메인 목록으로 간다. 지울 때는 이 화면에 머문다. */
  function pick(key: FilterKey, value?: string) {
    const picked = { ...filters, [key]: value };
    if (value) {
      openMain(picked);
    } else {
      kept.filters = picked;
      setFilters(picked);
    }
  }

  return (
    <Header
      works={filterWorks(filters)}
      filters={filters}
      onPick={pick}
      onHome={() => openMain({})}
      homeLabel="박수빈, 작업 목록으로"
      info={
        <div className={styles.info} role="group" aria-label="작업 정보">
          <div className={`${styles.cell} ${styles.title}`}>
            <h1>{work.title}</h1>
            {work.site && (
              <a
                href={work.site}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.site}
                aria-label={`${work.title} 사이트, 새 탭에서 열림`}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M0.8 11.2 L11.2 0.8 M2.4 0.8 H11.2 V9.6" />
                </svg>
              </a>
            )}
          </div>
          <button
            type="button"
            className={styles.cell}
            aria-label={`${work.course} 작업만 보기`}
            onClick={() => openMain({ course: work.course })}
          >
            {work.course}
          </button>
          <button
            type="button"
            className={styles.cell}
            aria-label={`${work.format} 작업만 보기`}
            onClick={() => openMain({ format: work.format })}
          >
            {work.format}
          </button>
          <button
            type="button"
            className={styles.cell}
            aria-label={`${work.date} ${work.year}년 작업만 보기`}
            onClick={() => openMain({ year: work.year })}
          >
            {work.date}
          </button>
          <nav className={`${styles.cell} ${styles.arrows}`} aria-label="다른 작업">
            <Link href={prev.href} aria-label={`이전 작업, ${prev.title}`}>
              <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
                <path d="M15.5 6 H1 M6 1 L1 6 L6 11" />
              </svg>
            </Link>
            <Link href={next.href} aria-label={`다음 작업, ${next.title}`}>
              <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true">
                <path d="M0.5 6 H15 M10 1 L15 6 L10 11" />
              </svg>
            </Link>
          </nav>
        </div>
      }
    />
  );
}
