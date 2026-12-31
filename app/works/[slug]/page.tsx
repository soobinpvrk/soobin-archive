import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Book, type Face } from "@/components/work/Book";
import main from "@/components/work/main.module.css";
import { Notes } from "@/components/work/Notes";
import { OutIcon } from "@/components/work/OutIcon";
import { WorkHeader } from "@/components/work/WorkHeader";
import { type Work, WORKS, getWork } from "@/data/works";
import styles from "./page.module.css";

/* 01과 09는 앞뒤 표지, 나머지는 펼친 면이다. */
const HEUN: Face[] = [
  "10H에서 12B까지, 거의 보이지 않던 글자가 아래로 갈수록 진해진다.",
  "흐린 연필 사진 위에 경도와 챕터 이름을 놓았다.",
  "들키기 싫었다는 말이 흐려지고, 쪽 번호도 거의 보이지 않는다.",
  "지우고 남은 지우개 똥에서 이야기가 시작된다.",
  "종이에 번진 손날 자국. 여기부터 흐린 글자가 없다.",
  "흐린 연필 두 자루가 펼침면 가운데를 가로지른다.",
  "의무처럼 썼다는 말도 숨기지 않고 적는다.",
  "지우기 위해서가 아니라, 남기기 위해서.",
  "책을 뒤집으면 앞표지의 문장이 이어진다.",
].map((note, i, notes) => {
  const page = i + 1;
  const cover = page === 1 ? "앞표지" : page === notes.length ? "뒤표지" : null;
  const label = `${page} / ${notes.length}`;
  return {
    page,
    label,
    note,
    sheets: [
      {
        src: `/works/heun/0${page}.jpg`,
        width: cover ? 1000 : 2000,
        height: cover ? 1414 : 1415,
        alt: `흔 ${cover ?? `펼친 면 ${label}`}`,
      },
    ],
  };
});

const DOOM6_LINKS = [
  {
    text: "Apple Music에서 듣기",
    href: "https://music.apple.com/kr/playlist/doom6/pl.u-qxylKv5F27m22Vp",
  },
  {
    text: "청음회에서 듣기 (세 번째 앨범)",
    href: "https://pi-listening-room-oct26.ordinary-peo-4748.chatgpt.site/",
  },
];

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
      <main className={main.main}>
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
      return (
        <>
          <Book faces={HEUN} />
          <Notes>
            <p>
              지울 수 있어서 좋았던 연필을, 정말 좋아했을까. 지우던 나에서 남기는 나로 바뀌어 온
              과정을 연필의 농도로 기록했다.
            </p>
            <p>
              흔적의 흔, 흔하디흔하다의 흔, 마흔과 아흔에서 열을 뜻하는 흔. 한 가지 뜻으로 묶이지
              않도록 한자로 쓰지 않았다.
            </p>
            <p className={styles.spec}>
              A4 세로, 표지 포함 16페이지
              <br />
              실로 묶은 중철 제본
            </p>
          </Notes>
        </>
      );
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
          <Notes>
            <p>
              들뜨고 싶지만 너무 들뜨고 싶지는 않은 주말 저녁을 위한 전자음악 컴필레이션 ‘Doom6’.
            </p>
            <p>
              미니어처처럼 작은 인물들이 조금씩 다른 걸음으로 반복되고, 그 위로 원형 비트가 세로로
              떨어진다. 쿨그레이 톤 위에 좌우로 뒤집혀 이어지는 둥근 로고타입으로 가볍고 세련된
              반복과 변주를 완성했다.
            </p>
            <ul className={styles.links}>
              {DOOM6_LINKS.map(({ text, href }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {text}
                    <OutIcon />
                    <span className={styles.notice}>새 탭에서 열림</span>
                  </a>
                </li>
              ))}
            </ul>
          </Notes>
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
