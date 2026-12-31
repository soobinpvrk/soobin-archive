/**
 * 웹폰트 로드는 이 파일에서 한다. Pretendard는 담소나 Area Extended가 없는
 * 환경에서 대신 쓰인다. 서체 순서와 두 서체의 연결 자리는 app/globals.css 맨 위에 있다.
 */
import localFont from "next/font/local";

export const pretendard = localFont({
  src: "./fonts/Pretendard-Variable.woff2",
  variable: "--font-pretendard",
  weight: "45 930",
  style: "normal",
  display: "swap",
});
