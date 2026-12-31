import type { Filters } from "@/data/works";

/* 메인은 한 주소(/)에 도입과 목록이 함께 있고, 해시로 어느 쪽인지 가린다.
   실제로 숨기고 보이는 일은 <html data-works>를 보는 CSS가 맡는다.
   그래야 목록 주소로 바로 들어왔을 때 도입이 한 번 번쩍이지 않는다. */

const isWorksHash = (hash: string) => hash === "#works" || hash === "#introduction";

/** 첫 화면을 그리기 전에 app/layout.tsx에서 실행하는 스크립트 */
export const VIEW_SCRIPT = `if(location.pathname==="/"&&/^#(works|introduction)$/.test(location.hash))document.documentElement.setAttribute("data-works","")`;

export function isWorksOpen() {
  return isWorksHash(window.location.hash);
}

export function showWorks(open: boolean) {
  document.documentElement.toggleAttribute("data-works", open);
}

/* 상세 화면에 다녀와도 이어지도록 컴포넌트 밖에 둔다. 새로고침하면 비워진다. */
export const kept: { filters: Filters; scrollY: number } = { filters: {}, scrollY: 0 };
