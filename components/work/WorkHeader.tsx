"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CourseName } from "@/components/home/CourseName";
import { Header } from "@/components/home/Header";
import { kept } from "@/components/home/view";
import { type FilterKey, type Filters, filterWorks, getWork, nextWork, prevWork } from "@/data/works";
import { OutIcon } from "./OutIcon";
import styles from "./WorkHeader.module.css";

/** 상세 화면의 헤더. 메인과 같은 헤더에 작업의 정보 줄을 붙인다. */
export function WorkHeader({ href }: { href: string }) {
  const router = useRouter();
  const [filters, setFilters] = useState<Filters>(kept.filters);
  const work = getWork(href);
  if (!work) return null;
  const prev = prevWork(work);
  const next = nextWork(work);
  /* 제목 옆 ↗가 여는 곳 */
  const out = work.site ?? work.link?.href;
  const outLabel = work.link ? `${work.title}, ${work.link.text}` : `${work.title} 사이트`;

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
            {out && (
              <a
                href={out}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.site}
                aria-label={`${outLabel}, 새 탭에서 열림`}
              >
                <OutIcon />
              </a>
            )}
          </div>
          <button
            type="button"
            className={styles.cell}
            aria-label={`${work.course} 작업만 보기`}
            onClick={() => openMain({ course: work.course })}
          >
            <CourseName>{work.course}</CourseName>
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
          {/* 마우스로는 화살표 커서로 옮기고, 이 링크는 초점이 갈 때만 보인다. */}
          <div className={`${styles.cell} ${styles.move}`}>
            <Link href={prev.href} className={styles.prev} aria-label={`prev, 이전 작업 ${prev.title}`}>
              prev
            </Link>
            <Link href={next.href} className={styles.next} aria-label={`next, 다음 작업 ${next.title}`}>
              next
            </Link>
          </div>
        </div>
      }
    />
  );
}
