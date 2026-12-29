"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { type FilterKey, type Filters, filterWorks } from "@/data/works";
import { Footer } from "./Footer";
import { Header } from "./Header";
import styles from "./Home.module.css";
import { Index } from "./Index";
import { Intro } from "./Intro";
import { Tiles } from "./Tiles";
import { isWorksOpen, showWorks } from "./view";

/* 상세 페이지에 다녀와도 이어지도록 컴포넌트 밖에 둔다. 새로고침하면 비워진다. */
const kept: { filters: Filters; scrollY: number } = { filters: {}, scrollY: 0 };

const useBrowserLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Home() {
  const [open, setOpen] = useState(false);
  /* 도입에서 눌러 열 때만 목록이 움직이며 나타난다. */
  const [entering, setEntering] = useState(false);
  const [filters, setFilters] = useState<Filters>(kept.filters);

  useBrowserLayoutEffect(() => {
    function sync() {
      /* 앞으로 가기로 상세 페이지에 갈 때도 불린다. 그때는 화면을 바꾸지 않는다. */
      if (window.location.pathname !== "/") return;
      const works = isWorksOpen();
      showWorks(works);
      setOpen(works);
      setEntering(false);
      if (works) window.scrollTo(0, kept.scrollY);
    }

    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
      showWorks(false);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    /* 예전 주소(/#introduction)를 새 주소로 바꾼다. */
    if (window.location.hash === "#introduction") {
      window.history.replaceState(null, "", "/#works");
    }

    function onScroll() {
      if (window.location.pathname === "/" && isWorksOpen()) {
        kept.scrollY = window.scrollY;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  const openWorks = useCallback(() => {
    kept.scrollY = 0;
    window.history.pushState(null, "", "/#works");
    showWorks(true);
    setEntering(true);
    setOpen(true);
    window.scrollTo(0, 0);
  }, []);

  const goHome = useCallback(() => {
    window.history.pushState(null, "", "/");
    showWorks(false);
    setOpen(false);
    window.scrollTo(0, 0);
  }, []);

  const pick = useCallback((key: FilterKey, value?: string) => {
    kept.filters = { ...kept.filters, [key]: value };
    setFilters(kept.filters);
  }, []);

  const works = filterWorks(filters);

  return (
    <>
      <div className={styles.intro}>
        <Intro active={!open} onOpen={openWorks} />
      </div>

      <div className={`${styles.works} ${entering ? styles.entering : ""}`}>
        <Header filters={filters} onPick={pick} onHome={goHome} />
        <main>
          <Tiles works={works} />
          <Index works={works} />
        </main>
        <Footer />
      </div>
    </>
  );
}
