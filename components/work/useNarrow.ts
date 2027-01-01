import { useSyncExternalStore } from "react";

const NARROW = "(max-width: 760px)";

/** 760px 이하인지. 서버와 처음 그릴 때는 아직 알 수 없어 undefined다. */
export function useNarrow() {
  return useSyncExternalStore<boolean | undefined>(
    (onChange) => {
      const query = window.matchMedia(NARROW);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(NARROW).matches,
    () => undefined,
  );
}
