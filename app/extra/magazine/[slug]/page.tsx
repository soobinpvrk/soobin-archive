import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MagazineViewer } from "@/components/MagazineViewer";
import { WorkHeader } from "@/components/work/WorkHeader";
import { MAGAZINES, getMagazine } from "@/data/magazine";
import { getWork } from "@/data/works";
import styles from "./page.module.css";

/* 매거진 두 권의 상세 화면. 한 권에 한 주소(/extra/magazine/<slug>). */
export function generateStaticParams() {
  return MAGAZINES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/extra/magazine/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const magazine = getMagazine(slug);
  if (!magazine) return {};
  return {
    title: `${magazine.label} — .psb`,
    description: `${magazine.title} — ${magazine.subtitle}. 3D로 넘겨 보는 인터뷰 매거진.`,
  };
}

export default async function MagazinePage({
  params,
}: PageProps<"/extra/magazine/[slug]">) {
  const { slug } = await params;
  const magazine = getMagazine(slug);
  const href = `/extra/magazine/${slug}`;
  if (!magazine || !getWork(href)) notFound();

  return (
    <div className={styles.screen}>
      <WorkHeader href={href} />
      <main className={styles.page}>
        {/* 권이 바뀌면 3D 장면을 새로 만든다 */}
        <MagazineViewer key={magazine.slug} magazine={magazine} />
      </main>
    </div>
  );
}
