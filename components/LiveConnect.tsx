"use client";

import { useEffect, useRef, useState } from "react";
import { Container, Section, Eyebrow } from "./ui";
import { ShieldCheck, Video, Check } from "./icons";

/* ---------------- 인터랙티브 연결 데모 ---------------- */

const STEPS = [
  { key: "verify", label: "본인확인 완료", hint: "휴대폰 KYC 인증", icon: ShieldCheck },
  { key: "match", label: "의료진 매칭 중…", hint: "면허 검증된 의료진 탐색", icon: Video },
  { key: "connected", label: "김서연 내과 전문의 · 연결됨", hint: "평균 3분 이내", icon: Check },
] as const;

function ConnectDemo() {
  const [step, setStep] = useState(0);
  const [sec, setSec] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  // 약 6초 사이클로 3단계를 진행하고, connected 에서 통화 시간을 센다.
  useEffect(() => {
    if (!playing) return;
    timers.current.forEach(clearTimeout);
    setStep(0);
    setSec(0);
    timers.current = [
      setTimeout(() => setStep(1), 2000),
      setTimeout(() => setStep(2), 4000),
    ];
    return () => timers.current.forEach(clearTimeout);
  }, [playing]);

  useEffect(() => {
    if (step !== 2) return;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [step]);

  const replay = () => {
    setPlaying(false);
    requestAnimationFrame(() => setPlaying(true));
  };

  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");

  return (
    <div className="rounded-2xl border border-line bg-surface p-3 shadow-e2">
      <div className="rounded-xl bg-gradient-to-br from-primary-700 to-primary-900 px-6 py-6 text-white">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[12px] font-semibold">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-400" />
            {step === 2 ? `진료 중 · ${mm}:${ss}` : "연결 중"}
          </span>
          <button
            onClick={replay}
            className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold transition-colors hover:bg-white/25"
          >
            다시 보기
          </button>
        </div>

        <ol className="mt-6 space-y-3">
          {STEPS.map((s, i) => {
            const done = i < step;
            const active = i === step;
            return (
              <li
                key={s.key}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-500 ${
                  active ? "bg-white/15" : "bg-white/5"
                } ${done || active ? "opacity-100" : "opacity-45"}`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${
                    done ? "bg-accent-400 text-primary-900" : active ? "bg-white/25" : "bg-white/10"
                  }`}
                >
                  {done ? <Check className="h-4 w-4" /> : <s.icon className="h-4 w-4 text-accent-400" />}
                </span>
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold">{s.label}</div>
                  <div className="text-[12px] text-white/70">{s.hint}</div>
                </div>
                {active && i < 2 ? (
                  <span className="ml-auto h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/* ---------------- 지역별 예상 연결시간 ---------------- */

const REGIONS: { name: string; eta: string; note: string }[] = [
  { name: "서울", eta: "1분 40초", note: "가장 빠름" },
  { name: "경기·인천", eta: "2분 10초", note: "" },
  { name: "부산·경남", eta: "2분 30초", note: "" },
  { name: "대구·경북", eta: "2분 50초", note: "" },
  { name: "광주·전라", eta: "3분 10초", note: "" },
  { name: "제주", eta: "3분 20초", note: "" },
];

function RegionEta() {
  const [idx, setIdx] = useState(0);
  const r = REGIONS[idx];
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 shadow-e1">
      <div className="text-[14px] font-semibold text-content">우리 지역 예상 연결 시간</div>
      <div className="mt-4 flex flex-wrap gap-2">
        {REGIONS.map((region, i) => (
          <button
            key={region.name}
            onClick={() => setIdx(i)}
            aria-pressed={i === idx}
            className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
              i === idx ? "bg-brand text-white" : "border border-line text-muted hover:text-content"
            }`}
          >
            {region.name}
          </button>
        ))}
      </div>
      <div className="mt-6 flex items-end gap-3">
        <div className="tnum text-[40px] font-extrabold leading-none text-content">{r.eta}</div>
        {r.note ? (
          <span className="mb-1 rounded-full bg-primary-50 px-2.5 py-0.5 text-[12px] font-semibold text-brand-ink">
            {r.note}
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-[13px] leading-6 text-muted">
        {r.name} 지역의 최근 4주 평균 연결 시간(예상)입니다. 실제 시간은 시간대·진료과·의료진
        가용성에 따라 달라질 수 있습니다.
      </p>
    </div>
  );
}

/* ---------------- 섹션 ---------------- */

export function LiveConnect() {
  return (
    <Section id="live">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>속도가 곧 배려입니다</Eyebrow>
          <h2 className="mt-5 text-balance text-[32px] font-bold leading-tight text-content md:text-[40px]">
            연결되는 과정을, 직접 보세요
          </h2>
          <p className="mt-4 text-[17px] leading-8 text-muted">
            정적인 숫자 대신 실제 흐름으로 증명합니다. 본인확인부터 의료진 연결까지 —
            지역별 예상 시간까지 확인해 보세요.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <ConnectDemo />
          <RegionEta />
        </div>
      </Container>
    </Section>
  );
}
