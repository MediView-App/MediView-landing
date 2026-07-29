/**
 * 랜딩 사이트 설정.
 *
 * 앱 스토어 URL 이 모두 설정되면 '출시됨'으로 보고 다운로드 버튼을 노출한다.
 * 아직 미설정(미출시)이면 CTA 는 '출시 알림 받기'(사전등록)로 동작한다 —
 * 죽은 href="#" 대신 실제로 무언가를 하도록.
 */

export const IOS_APP_URL = process.env.NEXT_PUBLIC_IOS_APP_URL || "";
export const ANDROID_APP_URL = process.env.NEXT_PUBLIC_ANDROID_APP_URL || "";

/** 두 스토어 링크가 모두 준비되어야 '다운로드' 흐름을 켠다. */
export const APP_LAUNCHED = Boolean(IOS_APP_URL && ANDROID_APP_URL);

export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@mediview.app";
export const ORG_INQUIRY_EMAIL =
  process.env.NEXT_PUBLIC_ORG_INQUIRY_EMAIL || "partners@mediview.app";
