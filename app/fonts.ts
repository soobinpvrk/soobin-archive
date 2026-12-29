/**
 * 웹폰트 로드는 이 파일에서 한다. Pretendard는 담소가 없는
 * 환경에서 대신 쓰이고, HanjaName은 朴琇彬 세 글자만 담고 있다(HanjaName-OFL.txt). 서체 순서와 담소 연결 자리는
 * app/globals.css 맨 위에 있다.
 */
import localFont from "next/font/local";

export const pretendard = localFont({
  src: "./fonts/Pretendard-Variable.woff2",
  variable: "--font-pretendard",
  weight: "45 930",
  style: "normal",
  display: "swap",
});

export const hanjaName = localFont({
  src: "./fonts/HanjaName.woff2",
  variable: "--font-hanja-name",
  weight: "400",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
});
