/**
 * 메인 화면의 작업 목록. 작업(그림 칸)과 헤더의 text 목록(줄)이 모두 이 배열을 쓴다.
 * 배열 순서가 화면 순서이다. Self-Introduction 작업은 맨 아래에 모으고,
 * 나머지는 최근 작업부터 놓는다.
 *
 * - href가 없으면 누를 수 없는 작업으로 나온다. 외부 주소(https://)는 새 탭에서 열린다.
 * - with는 지금 화면에 나오지 않는다. 상세 화면에서 쓸 자료로 남겨 둔다.
 * - date는 화면에 보이는 그대로 적고, year는 헤더의 year 조건에 쓴다.
 * - 완성하지 않은 작업은 넣지 않는다.
 */
export type WorkThumb =
  /** 표지: 자르지 않고 칸 가운데에 놓는다. raised는 어두운 표지용의 밝은 배경,
      wide는 높이 대신 칸 너비에 맞추는 가로로 긴 그림 */
  | {
      kind: "cover";
      src: string;
      width: number;
      height: number;
      alt: string;
      raised?: boolean;
      wide?: boolean;
    }
  /** 사진: 칸을 꽉 채운다. position은 잘릴 때 남길 위치 */
  | { kind: "photo"; src: string; alt: string; position?: string }
  | { kind: "audio"; length: string; alt: string }
  | { kind: "text"; text: string }
  /** 인생그래프: content/life-graph.ts의 욕망을 점과 글로 나열한다 */
  | { kind: "graph" };

export type Work = {
  title: string;
  course: string;
  format: string;
  with: string[];
  date: string;
  year: string;
  href?: string;
  thumb: WorkThumb;
};

export const WORKS: Work[] = [
  {
    title: "Happy Phi Year",
    course: "Personal",
    format: "연하장",
    with: [],
    date: "2027. 1.",
    year: "2027",
    thumb: {
      kind: "cover",
      src: "/works/happy-phi-year.jpg",
      width: 1500,
      height: 1000,
      alt: "양의 눈과 곱슬거리는 털 위에 황금비 나선을 그린 연하장, Happy Phi Year",
      wide: true,
    },
  },
  {
    title: "Phi Programs 리뉴얼",
    course: "Beautiful Interface",
    format: "웹사이트",
    with: [],
    date: "2026. 12.",
    year: "2026",
    href: "https://phi-renewal-design.vercel.app/",
    thumb: {
      kind: "cover",
      src: "/works/phi-programs.jpg",
      width: 1280,
      height: 768,
      alt: "Phi Programs 리뉴얼 웹사이트의 첫 화면",
      wide: true,
    },
  },
  {
    title: "흔",
    course: "Visual Translation",
    format: "매거진",
    with: ["심우진", "이주연", "서정민"],
    date: "2026. 12.",
    year: "2026",
    thumb: { kind: "cover", src: "/works/heun.jpg", width: 990, height: 1400, alt: "매거진 흔 표지" },
  },
  {
    title: "나를 움직일 방법",
    course: "Interviewing as Exploration",
    format: "매거진",
    with: [],
    date: "2026. 10.",
    year: "2026",
    href: "/extra/magazine/interviewer",
    thumb: {
      kind: "cover",
      src: "/magazine/interviewer/p01.webp",
      width: 996,
      height: 1585,
      alt: "매거진 나를 움직일 방법 표지",
      raised: true,
    },
  },
  {
    title: "재미와 자유",
    course: "Interviewing as Exploration",
    format: "매거진",
    with: [],
    date: "2026. 10.",
    year: "2026",
    href: "/extra/magazine/interviewee",
    thumb: {
      kind: "cover",
      src: "/magazine/interviewee/p01.webp",
      width: 996,
      height: 1585,
      alt: "매거진 재미와 자유 표지",
    },
  },
  {
    title: "Doom6",
    course: "Visual Translation",
    format: "앨범 커버",
    with: ["박세희"],
    date: "2026. 10.",
    year: "2026",
    thumb: { kind: "cover", src: "/works/doom6.jpg", width: 1200, height: 1200, alt: "Doom6 앨범 커버" },
  },
  {
    title: "이미지",
    course: "Self-Introduction",
    format: "이미지",
    with: [],
    date: "2026. 10.",
    year: "2026",
    href: "/introduction/5",
    thumb: {
      kind: "photo",
      src: "/introduction/5/05.jpg",
      alt: "노트북 자판을 두드리는 아이의 손",
      position: "50% 68%",
    },
  },
  {
    title: "지인 인터뷰",
    course: "Self-Introduction",
    format: "음성",
    with: [],
    date: "2026",
    year: "2026",
    href: "/introduction/3",
    thumb: { kind: "audio", length: "8:13", alt: "음성, 8분 13초" },
  },
  {
    title: "소설쓰기",
    course: "Self-Introduction",
    format: "글",
    with: [],
    date: "2026",
    year: "2026",
    href: "/introduction/2",
    thumb: {
      kind: "text",
      text: "천장에는 동그란 형광등이 하나 있다. 그 옆에 화재감지기, 조금 떨어진 곳에 스프링클러.",
    },
  },
  {
    title: "자문자답 인터뷰",
    course: "Self-Introduction",
    format: "글",
    with: [],
    date: "2026",
    year: "2026",
    href: "/introduction/1",
    thumb: {
      kind: "text",
      text: "푸들... 곱슬머리에 피부가 까매서 그런가... 친구들이 항상 갈색 푸들을 보면 저라고 했어요...",
    },
  },
  {
    title: "인생그래프",
    course: "Self-Introduction",
    format: "그래프",
    with: [],
    date: "2026",
    year: "2026",
    href: "/introduction/0",
    thumb: { kind: "graph" },
  },
];

/* ── 헤더의 조건 ── */

export const FILTER_KEYS = ["course", "format", "year"] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];
export type Filters = Partial<Record<FilterKey, string>>;

/** 고른 조건에 모두 맞는 작업. skip 칸의 조건은 보지 않는다. */
export function filterWorks(filters: Filters, skip?: FilterKey): Work[] {
  return WORKS.filter((work) =>
    FILTER_KEYS.every((key) => {
      const picked = filters[key];
      return key === skip || !picked || work[key] === picked;
    }),
  );
}

/** 한 칸의 선택지. 다른 칸에서 고른 조건에 맞는 값만 남긴다. */
export function filterOptions(filters: Filters, key: FilterKey): string[] {
  return [...new Set(filterWorks(filters, key).map((work) => work[key]))];
}
