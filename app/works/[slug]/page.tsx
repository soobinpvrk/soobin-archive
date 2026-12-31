import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Book } from "@/components/work/Book";
import { WorkHeader } from "@/components/work/WorkHeader";
import { type Work, WORKS, getWork } from "@/data/works";
import styles from "./page.module.css";

const HEUN = Array.from({ length: 9 }, (_, i) => {
  const cover = i === 0 || i === 8;
  return {
    src: `/works/heun/0${i + 1}.jpg`,
    width: cover ? 1000 : 2000,
    height: cover ? 1414 : 1415,
  };
});

/* 매거진 두 권은 /extra/magazine에 따로 있다. */
export function generateStaticParams() {
  return WORKS.filter((work) => work.href.startsWith("/works/")).map((work) => ({
    slug: work.href.slice("/works/".length),
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/works/[slug]">): Promise<Metadata> {
  const work = getWork(`/works/${(await params).slug}`);
  return work ? { title: `${work.title} — .psb` } : {};
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const work = getWork(`/works/${slug}`);
  if (!work) notFound();

  return (
    <>
      <WorkHeader href={work.href} />
      <main className={styles.main}>
        <Content slug={slug} work={work} />
        {work.with.length > 0 && <p className={styles.with}>with {work.with.join(", ")}</p>}
      </main>
    </>
  );
}

function Content({ slug, work }: { slug: string; work: Work }) {
  if (work.site) return <iframe src={work.site} title={work.title} className={styles.site} />;

  switch (slug) {
    case "heun":
      return <Book title={work.title} pages={HEUN} />;
    case "doom6":
      return (
        <>
          <div className={styles.pair}>
            <Image
              src={work.thumb.src}
              alt={work.thumb.alt}
              width={work.thumb.width}
              height={work.thumb.height}
              priority
            />
            <Image
              src="/works/doom6-phone.jpg"
              alt="휴대폰 음악 앱에서 연 Doom6 재생 목록"
              width={430}
              height={936}
              priority
            />
          </div>
          <p className={styles.text}>
            들뜨고 싶지만 너무 들뜨고 싶지는 않은 주말 저녁을 위한 전자음악 컴필레이션 ‘Doom6’.
          </p>
        </>
      );
    default:
      return (
        <Image
          src={work.thumb.src}
          alt={work.thumb.alt}
          width={work.thumb.width}
          height={work.thumb.height}
          sizes="(max-width: 760px) 100vw, 120vh"
          className={styles.picture}
          priority
        />
      );
  }
}
