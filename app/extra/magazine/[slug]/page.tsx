import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Book, type Face } from "@/components/work/Book";
import main from "@/components/work/main.module.css";
import { Notes, Spec } from "@/components/work/Notes";
import { WorkHeader } from "@/components/work/WorkHeader";
import {
  type Magazine,
  MAGAZINES,
  getMagazine,
  magazineFolio,
  magazinePageSrc,
} from "@/data/magazine";
import { getWork } from "@/data/works";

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
    description: `${magazine.title} — ${magazine.subtitle}. 넘겨 보는 인터뷰 매거진.`,
  };
}

/** 표지는 한 장, 본문은 perFace쪽씩 묶는다. */
function facesOf(magazine: Magazine, perFace: 1 | 2): Face[] {
  const { pageCount, label } = magazine;
  const total = magazineFolio(magazine, pageCount - 1);

  const face = (pages: number[]): Face => {
    const cover = pages[0] === 1 ? "표지" : pages[0] === pageCount ? "뒤표지" : null;
    return {
      page: pages[0],
      label: cover ?? `${pages.map((p) => magazineFolio(magazine, p)).join("–")} / ${total}`,
      sheets: pages.map((p) => ({
        src: magazinePageSrc(magazine, p),
        width: magazine.pageWidth,
        height: magazine.pageHeight,
        alt: `${label} ${cover ?? `${magazineFolio(magazine, p)}쪽`}`,
        outlined: cover !== null && magazine.darkCover,
      })),
    };
  };

  const faces = [face([1])];
  for (let p = 2; p < pageCount; p += perFace) {
    faces.push(face(perFace === 2 ? [p, p + 1] : [p]));
  }
  faces.push(face([pageCount]));
  return faces;
}

export default async function MagazinePage({
  params,
}: PageProps<"/extra/magazine/[slug]">) {
  const { slug } = await params;
  const magazine = getMagazine(slug);
  const href = `/extra/magazine/${slug}`;
  const work = getWork(href);
  if (!magazine || !work) notFound();

  return (
    <>
      <WorkHeader href={href} />
      <main className={main.main}>
        <Book
          href={href}
          faces={facesOf(magazine, 2)}
          narrowFaces={facesOf(magazine, 1)}
          chapters={magazine.chapters.map((c) => ({
            ...c,
            folio: String(magazineFolio(magazine, c.page) ?? ""),
          }))}
        />
        <Notes work={work}>
          <p>{magazine.task}</p>
          <div>
            {magazine.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
          <Spec lines={["115×183mm", `${magazine.pageCount}페이지`]} />
        </Notes>
      </main>
    </>
  );
}
