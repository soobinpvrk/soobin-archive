import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./WorkLink.module.css";

type Props = { href: string; className: string; children: ReactNode };

/** 작업 칸과 목록이 함께 쓰는 링크. 외부 주소만 새 탭에서 연다. */
export function WorkLink({ href, className, children }: Props) {
  if (!/^https?:\/\//.test(href)) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.external} ${className}`}
    >
      {children}
      <span className={styles.notice}>새 탭에서 열림</span>
    </a>
  );
}
