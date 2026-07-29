"use client";

/**
 * 경량 분석 이벤트 헬퍼.
 *
 * GA(gtag)나 dataLayer 가 로드되어 있으면 그쪽으로 이벤트를 흘리고, 없으면
 * 조용히 무시한다(설치 전에도 호출부는 그대로 두면 됨). CTA 전환처럼 핵심
 * 퍼널을 측정하기 위한 최소 계약.
 */
type Props = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, props: Props = {}): void {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...props });
    window.gtag?.("event", event, props);
  } catch {
    // 측정 실패가 사용자 흐름을 막으면 안 된다.
  }
}
