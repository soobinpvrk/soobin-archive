import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Book, type Face } from "@/components/work/Book";
import type { Layer } from "@/components/work/BookSide";
import main from "@/components/work/main.module.css";
import { Notes, Spec } from "@/components/work/Notes";
import { type Reason, Reasons } from "@/components/work/Reasons";
import { Stage } from "@/components/work/Stage";
import { WorkHeader } from "@/components/work/WorkHeader";
import { type Work, WORKS, getWork } from "@/data/works";
import styles from "./page.module.css";

/** 그림 한 장으로 된 펼친 면을 왼쪽과 오른쪽 절반으로 나눈다. */
function halvesOf(picture: { src: string; width: number; height: number; alt: string }) {
  return {
    left: [{ ...picture, half: "left" }] satisfies Layer[],
    right: [{ ...picture, half: "right", alt: "" }] satisfies Layer[],
  };
}

const heunCover = (side: "front" | "back", alt: string): Layer => ({
  src: `/works/heun/cover-${side}.jpg`,
  width: 1400,
  height: 1980,
  alt,
});

const heunTracing = (side: "front" | "back", tracing: "closed" | "open"): Layer => ({
  src: `/works/heun/tracing-${side}.png`,
  width: 1400,
  height: 1980,
  alt: "",
  tracing,
});

/* 앞뒤 표지는 트레싱지를 덮은 면과 펼친 면으로 두 번씩 나온다.
   좁은 화면에서는 펼친 트레싱지를 놓을 자리가 없어 표지만 보여준다. */
function heunFaces(narrow: boolean): Face[] {
  return [
    {
      page: 1,
      label: "1 / 9",
      name: "트레싱지를 덮은 앞표지",
      right: [heunCover("front", "흔, 트레싱지를 덮은 앞표지"), heunTracing("front", "closed")],
      leaf: {
        front: [heunTracing("front", "closed")],
        back: [heunTracing("front", "open")],
        fade: narrow ? "after" : undefined,
      },
    },
    {
      page: 2,
      label: "1 / 9",
      name: "트레싱지를 펼친 앞표지",
      left: narrow ? undefined : [heunTracing("front", "open")],
      right: [heunCover("front", "흔, 트레싱지를 펼친 앞표지")],
    },
    ...Array.from({ length: 7 }, (_, i) => {
      const label = `${i + 2} / 9`;
      return {
        page: i + 3,
        label,
        ...halvesOf({
          src: `/works/heun/0${i + 2}.jpg`,
          width: 2000,
          height: 1415,
          alt: `흔 펼친 면 ${label}`,
        }),
      };
    }),
    {
      page: 10,
      label: "9 / 9",
      name: "트레싱지를 펼친 뒤표지",
      left: [heunCover("back", "흔, 트레싱지를 펼친 뒤표지")],
      right: narrow ? undefined : [heunTracing("back", "open")],
      leaf: {
        front: [heunTracing("back", "open")],
        back: [heunTracing("back", "closed")],
        fade: narrow ? "before" : undefined,
      },
    },
    {
      page: 11,
      label: "9 / 9",
      name: "트레싱지를 덮은 뒤표지",
      left: [heunCover("back", "흔, 트레싱지를 덮은 뒤표지"), heunTracing("back", "closed")],
    },
  ];
}

const HEUN = heunFaces(false);
const HEUN_NARROW = heunFaces(true);

const SIREO: Face[] = [
  {
    page: 1,
    label: "1 / 3",
    right: [{ src: "/works/sireo/01.jpg", width: 1000, height: 1579, alt: "싫어 표지" }],
  },
  {
    page: 2,
    label: "2 / 3",
    left: ["paper"],
    right: [
      { src: "/works/sireo/02.jpg", width: 1000, height: 1579, alt: "싫어 1장 결핍의 첫 쪽" },
    ],
  },
  {
    page: 3,
    label: "3 / 3",
    ...halvesOf({
      src: "/works/sireo/03.jpg",
      width: 2000,
      height: 1579,
      alt: "싫어 펼친 면, 몰리의 뜻과 유래와 사유",
    }),
  },
];

const PHI_SUMMARY = [
  {
    name: "과제",
    text: "핵심 경험을 정하고 레퍼런스의 원리를 분석해, Phi의 Programs 페이지를 매주 고쳐 가는 과제.",
  },
  {
    name: "핵심 경험",
    text: "1년 전일제에 대한 부담과 신설 학교에 대한 불안을 넘어, 여기서 훈련하면 성장할 수 있겠다는 확신을 얻고 지원을 결심하게 한다.",
  },
  {
    name: "문제",
    text: "비슷한 글이 좁은 폭에 이어져 중요한 정보를 찾기 어려웠다. 일정과 수업, 전문가 정보도 흩어져 있어 방문자가 직접 기억하고 이어 붙여야 했다.",
  },
  {
    name: "해결",
    text: "철학은 큰 글자로, 일정은 타임라인으로, 수업은 성격별 목록으로 나눴다. 함께 봐야 할 정보는 한자리에 모으고, 큰 정보에서 작은 정보로 이어지게 했다.",
  },
];

const PHI_REASONS: Reason[] = [
  {
    name: "첫 화면",
    reason:
      "도구가 아니라 사고방식을 가르친다는 점이 이 학교를 고를 이유라서 제목으로 두었다. 다만 프로그램을 보러 온 사람이 헤매지 않게, 기간과 시수, 개강 같은 개요를 같은 화면에 놓았다.",
    pictures: [
      { src: "/works/phi-programs/first-before.jpg", height: 708, alt: "기존 첫 화면", caption: "기존, 2026. 11." },
      { src: "/works/phi-programs/first-after.jpg", height: 708, alt: "리뉴얼한 첫 화면", caption: "리뉴얼" },
    ],
  },
  {
    name: "지원 대상",
    reason:
      "소개 글 한 문단을 차지하던 지원 자격을 개요의 한 칸으로 옮겼다. 자격은 지원할 때 확인하는 조건이지, 학교를 이해하는 출발점은 아니다.",
  },
  {
    name: "상단 메뉴",
    reason:
      "검은 바도 검토했지만 기존의 흰색을 유지했다. 검은 바는 구분이 분명한 대신 제목보다 먼저 보인다. 메뉴에서 검은색은 신청 버튼에만 썼다.",
  },
  {
    name: "배경색",
    reason:
      "선만으로는 주제가 어디서 바뀌는지 알기 어렵다. 주제가 크게 바뀌는 곳에 옅은 회색 면을 깔아 구분하고, 흰 화면이 길게 이어지는 부담도 줄였다.",
  },
  {
    name: "역량과 태도",
    reason:
      "역량은 무엇을 훈련하는지, 태도는 어떻게 배우는지를 말한다. 둘이 함께 '스스로 답을 찾는 사고방식'을 만들기 때문에, 위아래로 나누지 않고 나란히 두었다.",
    pictures: [
      { src: "/works/phi-programs/traits-before.jpg", height: 1489, alt: "기존 역량과 태도", caption: "기존, 2026. 11." },
      { src: "/works/phi-programs/traits-after.jpg", height: 1002, alt: "리뉴얼한 역량과 태도", caption: "리뉴얼" },
    ],
  },
  {
    name: "연간구조",
    reason:
      "글만으로는 각 시기의 길이가, 막대만으로는 그때 하는 일이 보이지 않는다. 길이와 순서는 막대로, 활동은 글로 나눠 1년을 그려볼 수 있게 했다.",
  },
  {
    name: "방학과 캠프",
    reason:
      "따로 떨어져 있던 캠프를 연간구조 안에 넣었다. 언제 하는지를 알아야 무엇을 하는지도 이해된다.",
    pictures: [
      {
        src: "/works/phi-programs/camp-before.jpg",
        height: 1086,
        alt: "기존 방학과 캠프",
        caption:
          "기존, 2026. 11. 연간 구조와 캠프 설명 사이에 다른 내용 네 묶음이 있었다.",
      },
      { src: "/works/phi-programs/camp-after.jpg", height: 1602, alt: "리뉴얼한 방학과 캠프", caption: "리뉴얼" },
    ],
  },
  {
    name: "수업과 전문가",
    reason:
      "무엇을 누구에게 배우는지는 함께 궁금한 정보다. 수업 이름 옆에 전문가와 설명을 붙여, 페이지를 오가지 않고 비교하게 했다.",
    pictures: [
      { src: "/works/phi-programs/course-before.jpg", height: 1071, alt: "기존 수업과 전문가", caption: "기존, 2026. 11." },
      { src: "/works/phi-programs/course-after.jpg", height: 1071, alt: "리뉴얼한 수업과 전문가", caption: "리뉴얼" },
    ],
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
        {slug === "phi-programs" && <Reasons title="디자인 이유 여덟 가지" items={PHI_REASONS} />}
      </main>
    </>
  );
}

function Content({ slug, work }: { slug: string; work: Work }) {
  switch (slug) {
    case "phi-programs":
      return (
        <>
          <Stage href={work.href}>
            <div className={styles.screen}>
              <iframe
                src={work.site}
                title={work.title}
                className={`${styles.site} ${styles.desktop}`}
              />
            </div>
          </Stage>
          <Notes work={work}>
            {PHI_SUMMARY.map(({ name, text }) => (
              <div key={name} className={styles.summary}>
                <h2>{name}</h2>
                <p>{text}</p>
              </div>
            ))}
          </Notes>
        </>
      );
    case "heun":
      return (
        <>
          <Book href={work.href} faces={HEUN} narrowFaces={HEUN_NARROW} ratio={2000 / 1415} />
          <Notes work={work}>
            <p>
              {"'A Thing I Love'. 좋아하는 문화 하나를 처음 접하는 사람에게 소개하는 매거진을 만드는 과제. "}
              앞선 과제에서 둘이 나눠 맡던 이미지와 그래픽을 이번에는 혼자 했다.
            </p>
            <p>
              지울 수 있어서 좋았던 연필을, 정말 좋아했을까. 지우던 나에서 남기는 나로 바뀌어 온
              과정을 연필의 농도로 기록했다.
            </p>
            <p>
              흔적의 흔, 흔하디흔하다의 흔, 마흔과 아흔에서 열을 뜻하는 흔. 한 가지 뜻으로 묶이지
              않도록 한자로 쓰지 않았다.
            </p>
            <Spec lines={["A4 세로, 표지 포함 16페이지", "실로 묶은 중철 제본"]} />
          </Notes>
        </>
      );
    case "sireo":
      return (
        <>
          <Book href={work.href} faces={SIREO} ratio={2000 / 1579} />
          <Notes work={work}>
            <p>
              Art of Reading 수업에서 만든 어휘집으로 책의 구조를 잡고, 매주 바뀌는 글에 맞춰 조판을
              고쳐 가는 과제.
            </p>
            <p>
              싫어하는 사람이나 상황을 적고, 그에 맞는 단어를 직접 만든 어휘집. 싫은 것을 꺼내 놓되
              감정적이지 않게, 담담한 말투로 풀이했다.
            </p>
            <p>
              이런 걸 싫다고 해도 되나. 진짜 싫어하는 게 맞나. 나도 이런 면이 있지 않을까.
              반신반의하는 마음이라 표지도 반만 칠했다.
            </p>
            <Spec lines={["95×150mm", "주머니에 쏙 들어가는 크기"]} />
          </Notes>
        </>
      );
    case "doom6":
      return (
        <>
          <Stage href={work.href}>
            <Image
              src={work.thumb.src}
              alt={work.thumb.alt}
              width={work.thumb.width}
              height={work.thumb.height}
              sizes="(max-width: 760px) 100vw, 64vh"
              className={styles.cover}
              priority
            />
          </Stage>
          <Notes work={work}>
            <p>
              이미지와 그래픽을 맡은 두 사람이 한 팀으로 콘셉트를 정하고, 4주 동안 앨범 커버를 만드는
              과제. 여기서는 그래픽을 맡았다.
            </p>
            <p>
              둠— 둠— 둠— 둠칫— 둠칫— 둠칫둠칫—
              <br />
              잘게 쪼개지는 비트 위에 삐끗삐끗 미묘하게 어긋나는 멜로디. 여름과 가을 사이 선선한 주말
              저녁, 놀러 나가는 길에 가볍게 텐션을 끌어올리고 싶은 성수 힙쟁이를 위한 앨범.
            </p>
            <p>
              미니어처처럼 작은 인물들이 조금씩 다른 걸음으로 반복되고, 그 위로 원형 비트가 세로로
              떨어진다. 쿨그레이 톤 위에 좌우로 뒤집혀 이어지는 둥근 로고타입으로 가볍고 세련된
              반복과 변주를 완성했다.
            </p>
          </Notes>
        </>
      );
    case "happy-phi-year":
      return (
        <>
          <Stage href={work.href}>
            <Image
              src="/works/happy-phi-year-set.jpg"
              alt="연하장 Happy Phi Year의 앞면과 뒷면 두 장. 앞면에는 양의 눈과 황금비 나선이, 뒷면에는 붉은 글씨로 새해 인사가 있다."
              width={3000}
              height={2000}
              sizes="(max-width: 760px) 100vw, 120vh"
              className={styles.picture}
              priority
            />
          </Stage>
          <Notes work={work}>
            <p>붉은 양의 해, 2027년 정미년을 맞아 만든 연하장.</p>
            <p>양의 곱슬거리는 털 위에 황금비 나선을 겹쳤다.</p>
            <p>제목의 Phi는 황금비를 나타내는 기호 φ이자, 지금 다니는 학교의 이름이다.</p>
            <p>
              {"뒷면은 두 가지다. 하나는 'Wishing you'의 you를 암양을 뜻하는 ewe로 바꿔 완벽한 비율의 한 해를 빌었다."}
            </p>
            <p>
              {"다른 하나에는 넓게 보고 황금빛으로 자라자는 뜻으로 'See wide. Grow golden.'이라고 적었다."}
            </p>
          </Notes>
        </>
      );
    case "soobinne":
      return (
        <>
          <Stage href={work.href}>
            <iframe
              src={work.site}
              title={work.title}
              className={`${styles.site} ${styles.medium}`}
            />
          </Stage>
          <Notes work={work}>
            <p>
              매주 제약 하나로 자기소개를 하고, 결과물을 누구나 들어올 수 있는 공간에 쌓는 과제. 10주
              동안 이어진다.
            </p>
            <p>제약은 형식만 정해지고, 누구에게 어떻게 소개할지는 스스로 정한다.</p>
            <p>
              인생그래프를 그리고, 스스로 묻고 답하고, 소설을 쓰고, 지인에게 나를 물었다. 같은
              사람인데 방식이 바뀔 때마다 다른 모습이 나왔다.
            </p>
            <Spec lines={["그래프, 글, 음성, 이미지"]} />
          </Notes>
        </>
      );
  }
}
