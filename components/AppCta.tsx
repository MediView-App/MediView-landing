"use client";

import { useEffect, useState } from "react";
import { PreRegister } from "./PreRegister";
import { QrCode } from "./QrCode";
import { useDevice } from "@/lib/useDevice";
import { track } from "@/lib/analytics";
import { APP_LAUNCHED, IOS_APP_URL, ANDROID_APP_URL } from "@/lib/site";
import { ArrowRight } from "./icons";

type Tone = "onDark" | "default";

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/25 h-13 px-7 text-[16px]";

function primaryCls(tone: Tone) {
  return tone === "onDark"
    ? `${btnBase} bg-white !text-primary-700 hover:-translate-y-0.5`
    : `${btnBase} bg-brand text-white shadow-e1 hover:shadow-[var(--shadow-glow)] hover:-translate-y-0.5`;
}
function secondaryCls(tone: Tone) {
  return tone === "onDark"
    ? `${btnBase} !text-white ring-1 ring-inset ring-white/30 hover:bg-white/10`
    : `${btnBase} bg-surface text-content border border-line-strong hover:border-brand hover:text-brand-ink`;
}

/**
 * 앱 다운로드/사전등록 CTA.
 * - 출시됨(스토어 URL 설정): 기기별로 알맞은 스토어를 우선 노출, 분석 이벤트 발화.
 * - 미출시: '출시 알림 받기'(사전등록) 흐름으로 폴백. 죽은 href="#" 제거.
 */
export function AppCta({ tone = "default" }: { tone?: Tone }) {
  const device = useDevice();
  const [preOpen, setPreOpen] = useState(false);
  const [preRole, setPreRole] = useState<"patient" | "org">("patient");

  // 데스크톱 방문자가 휴대폰으로 스캔하도록 QR 값을 준비(출시 전엔 현재 사이트 URL).
  const [qrValue, setQrValue] = useState("");
  useEffect(() => {
    setQrValue(APP_LAUNCHED ? IOS_APP_URL || ANDROID_APP_URL : window.location.href);
  }, []);

  const openPre = (role: "patient" | "org") => {
    setPreRole(role);
    setPreOpen(true);
    track("cta_preregister_open", { role, placement: tone });
  };

  const storeLink = (store: "ios" | "android") => {
    const url = store === "ios" ? IOS_APP_URL : ANDROID_APP_URL;
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("app_download_click", { store, device })}
        className={store === (device === "android" ? "android" : "ios") ? primaryCls(tone) : secondaryCls(tone)}
      >
        {store === "ios" ? "App Store" : "Google Play"}
        {store === (device === "android" ? "android" : "ios") ? (
          <ArrowRight className="h-[18px] w-[18px]" />
        ) : null}
      </a>
    );
  };

  return (
    <>
      <div className="flex flex-wrap justify-center gap-3">
        {APP_LAUNCHED ? (
          <>
            {/* 기기에 맞는 스토어를 먼저(primary) 배치 */}
            {device === "android" ? (
              <>
                {storeLink("android")}
                {storeLink("ios")}
              </>
            ) : (
              <>
                {storeLink("ios")}
                {storeLink("android")}
              </>
            )}
          </>
        ) : (
          <button onClick={() => openPre("patient")} className={primaryCls(tone)}>
            출시 알림 받기
            <ArrowRight className="h-[18px] w-[18px]" />
          </button>
        )}
        <button onClick={() => openPre("org")} className={secondaryCls(tone)}>
          의료기관으로 시작
        </button>
      </div>

      {/* 데스크톱: 휴대폰으로 스캔 유도 QR */}
      {device === "desktop" && qrValue ? (
        <div className="mt-8 flex justify-center">
          <QrCode value={qrValue} size={124} label="휴대폰으로 스캔" />
        </div>
      ) : null}

      <PreRegister open={preOpen} onClose={() => setPreOpen(false)} defaultRole={preRole} />
    </>
  );
}
