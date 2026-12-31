/**
 * 메인 화면의 작업 목록. 작업(그림 칸)과 헤더의 text 목록(줄)이 모두 이 배열을 쓴다.
 * 배열 순서가 화면 순서이다. Self-Introduction 작업은 맨 아래에 모으고,
 * 나머지는 최근 작업부터 놓는다.
 *
 * - href는 누르면 열리는 상세 화면이다. 매거진 두 권은 /extra/magazine, 나머지는 /works 아래에 있다.
 * - site가 있으면 상세 화면이 그 주소를 안에 띄운다.
 * - with와 experts는 상세 화면의 내용 아래에 적는다.
 * - date는 화면에 보이는 그대로 적고, year는 헤더의 year 조건에 쓴다.
 * - 완성하지 않은 작업은 넣지 않는다.
 */
export type WorkThumb = {
  /** 자르지 않고 칸 가운데에 놓는다. */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** 어두운 표지용의 밝은 배경 */
  raised?: boolean;
  /** 높이 대신 칸 너비에 맞추는 가로로 긴 그림 */
  wide?: boolean;
  /** 칸에서 차지하는 크기(%). wide는 칸 너비, 나머지는 칸 높이 기준이다. 없으면 88, 82 */
  size?: number;
};

/** 메인의 칸에 마우스를 올리면 표지 대신 보이는 다른 면 */
export type WorkPeek = {
  /** 한 장, 또는 틈 없이 나란히 놓을 두 장 */
  images: { src: string; width: number; height: number }[];
  /** 뜻은 thumb과 같다. */
  wide?: boolean;
  size?: number;
};

export type Work = {
  title: string;
  course: string;
  format: string;
  /** 함께 만든 사람 */
  with: string[];
  /** Phi 수업의 전문가. role은 맡은 부분이다. */
  experts?: { name: string; role?: string }[];
  date: string;
  year: string;
  href: string;
  site?: string;
  thumb: WorkThumb;
  peek: WorkPeek;
};

export const WORKS: Work[] = [
  {
    title: "Happy Phi Year",
    course: "Personal",
    format: "연하장",
    with: [],
    date: "2027. 1.",
    year: "2027",
    href: "/works/happy-phi-year",
    thumb: {
      src: "/works/happy-phi-year.jpg",
      width: 1500,
      height: 1000,
      alt: "양의 눈과 곱슬거리는 털 위에 황금비 나선을 그린 연하장, Happy Phi Year",
      wide: true,
      size: 58,
    },
    peek: {
      images: [{ src: "/works/happy-phi-year-back.jpg", width: 1500, height: 1000 }],
      wide: true,
      size: 58,
    },
  },
  {
    title: "흔",
    course: "Visual Translation",
    format: "매거진",
    with: [],
    experts: [
      { name: "심우진", role: "제목" },
      { name: "이주연", role: "이미지" },
      { name: "서정민", role: "그래픽" },
    ],
    date: "2026. 12.",
    year: "2026",
    href: "/works/heun",
    thumb: { src: "/works/heun.jpg", width: 990, height: 1400, alt: "매거진 흔 표지" },
    peek: {
      images: [{ src: "/works/heun/02.jpg", width: 2000, height: 1415 }],
      wide: true,
    },
  },
  {
    title: "싫어",
    course: "Typography as Foundation",
    format: "어휘집",
    with: [],
    experts: [{ name: "심우진" }],
    date: "2026. 12.",
    year: "2026",
    href: "/works/sireo",
    thumb: {
      src: "/works/sireo/01.jpg",
      width: 1000,
      height: 1579,
      alt: "어휘집 싫어 표지",
      size: 58,
    },
    peek: {
      images: [{ src: "/works/sireo/03.jpg", width: 2000, height: 1579 }],
      size: 58,
    },
  },
  {
    title: "Phi Programs 리뉴얼",
    course: "Beautiful Interface",
    format: "웹사이트",
    with: [],
    experts: [{ name: "김영준" }],
    date: "2026. 12.",
    year: "2026",
    href: "/works/phi-programs",
    site: "https://phi-renewal-design.vercel.app/",
    thumb: {
      src: "/works/phi-programs.jpg",
      width: 1280,
      height: 768,
      alt: "Phi Programs 리뉴얼 웹사이트의 첫 화면",
      wide: true,
    },
    peek: {
      images: [{ src: "/works/phi-programs/traits-after.jpg", width: 1200, height: 1002 }],
    },
  },
  {
    title: "나를 움직일 방법",
    course: "Interviewing as Exploration",
    format: "매거진",
    with: [],
    experts: [{ name: "최성운" }],
    date: "2026. 10.",
    year: "2026",
    href: "/extra/magazine/interviewer",
    thumb: {
      src: "/magazine/interviewer/p01.webp",
      width: 996,
      height: 1585,
      alt: "매거진 나를 움직일 방법 표지",
      raised: true,
    },
    peek: {
      images: [
        { src: "/magazine/interviewer/p02.webp", width: 996, height: 1585 },
        { src: "/magazine/interviewer/p03.webp", width: 996, height: 1585 },
      ],
    },
  },
  {
    title: "재미와 자유",
    course: "Interviewing as Exploration",
    format: "매거진",
    with: [],
    experts: [{ name: "최성운" }],
    date: "2026. 10.",
    year: "2026",
    href: "/extra/magazine/interviewee",
    thumb: {
      src: "/magazine/interviewee/p01.webp",
      width: 996,
      height: 1585,
      alt: "매거진 재미와 자유 표지",
    },
    peek: {
      images: [
        { src: "/magazine/interviewee/p20.webp", width: 996, height: 1585 },
        { src: "/magazine/interviewee/p21.webp", width: 996, height: 1585 },
      ],
    },
  },
  {
    title: "Doom6",
    course: "Visual Translation",
    format: "앨범 커버",
    with: ["박세희"],
    experts: [{ name: "서정민" }, { name: "이주연" }],
    date: "2026. 10.",
    year: "2026",
    href: "/works/doom6",
    thumb: { src: "/works/doom6.jpg", width: 1200, height: 1200, alt: "Doom6 앨범 커버", size: 58 },
    peek: {
      images: [{ src: "/works/doom6-phone.jpg", width: 430, height: 936 }],
    },
  },
  {
    title: "수빈이네",
    course: "Self-Introduction",
    format: "웹사이트",
    with: [],
    experts: [{ name: "민구홍" }],
    date: "2026",
    year: "2026",
    href: "/works/soobinne",
    site: "https://soobinne.vercel.app/",
    thumb: {
      src: "/works/subine.jpg",
      width: 1280,
      height: 768,
      alt: "수빈이네 웹사이트의 첫 화면, 안녕하세요 저는",
      wide: true,
    },
    peek: {
      images: [{ src: "/works/soobinne-list.jpg", width: 1280, height: 768 }],
      wide: true,
    },
  },
];

/** 칸이 좁을 때 보이는 course 약자 */
export const COURSE_SHORT: Record<string, string> = {
  "Interviewing as Exploration": "IAE",
  "Visual Translation": "VT",
  "Typography as Foundation": "TAF",
  "Beautiful Interface": "BI",
  "Self-Introduction": "SI",
};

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

/** 상세 화면의 주소로 작업을 찾는다. */
export function getWork(href: string) {
  return WORKS.find((work) => work.href === href);
}

/** 화면 순서로 다음 작업. 마지막 다음은 처음이다. */
export function nextWork(work: Work) {
  return WORKS[(WORKS.indexOf(work) + 1) % WORKS.length];
}
