"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

type Role = "patient" | "org";

/** '출시 알림 받기' 사전등록 모달. 접근성(dialog·ESC·포커스) 포함. */
export function PreRegister({
  open,
  onClose,
  defaultRole = "patient",
}: {
  open: boolean;
  onClose: () => void;
  defaultRole?: Role;
}) {
  const [role, setRole] = useState<Role>(defaultRole);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setRole(defaultRole);
    setState("idle");
    setError(null);
    const t = setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, defaultRole, onClose]);

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    setError(null);
    try {
      const res = await fetch("/api/preregister", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), phone: phone.trim(), role }),
      });
      const data = (await res.json().catch(() => null)) as { message?: string } | null;
      if (!res.ok) throw new Error(data?.message || "접수에 실패했어요.");
      setState("done");
      track("preregister_submit", { role });
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "접수에 실패했어요.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-black/50 px-5 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="prereg-title"
        className="w-full max-w-md rounded-3xl border border-line bg-surface p-7 shadow-e3"
        onClick={(e) => e.stopPropagation()}
      >
        {state === "done" ? (
          <div className="py-6 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary-50 text-brand">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5L20 6" />
              </svg>
            </div>
            <h2 className="mt-5 text-[20px] font-bold text-content">사전등록 완료</h2>
            <p className="mt-2 text-[15px] leading-7 text-muted">
              출시되면 가장 먼저 알려드릴게요. 감사합니다!
            </p>
            <button
              onClick={onClose}
              className="mt-6 h-11 w-full rounded-full bg-brand font-semibold text-white transition-shadow hover:shadow-[var(--shadow-glow)]"
            >
              닫기
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between">
              <div>
                <h2 id="prereg-title" className="text-[20px] font-bold text-content">
                  출시 알림 받기
                </h2>
                <p className="mt-1.5 text-[14px] leading-6 text-muted">
                  준비되는 대로 알려드릴게요. 스팸은 보내지 않습니다.
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="닫기"
                className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-content"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* 역할 선택 */}
            <div className="mt-5 grid grid-cols-2 gap-2 rounded-full bg-surface-2 p-1">
              {(["patient", "org"] as Role[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  aria-pressed={role === r}
                  className={`h-9 rounded-full text-[14px] font-semibold transition-colors ${
                    role === r ? "bg-surface text-brand-ink shadow-e1" : "text-muted"
                  }`}
                >
                  {r === "patient" ? "개인" : "의료기관"}
                </button>
              ))}
            </div>

            <form onSubmit={submit} className="mt-4 space-y-3">
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-semibold text-muted">이메일</span>
                <input
                  ref={inputRef}
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-12 w-full rounded-xl border border-line bg-canvas px-4 text-[15px] text-content outline-none transition-colors focus:border-brand"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[13px] font-semibold text-muted">
                  휴대폰 <span className="font-normal text-subtle">(선택)</span>
                </span>
                <input
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010-0000-0000"
                  className="h-12 w-full rounded-xl border border-line bg-canvas px-4 text-[15px] text-content outline-none transition-colors focus:border-brand"
                />
              </label>

              {error ? <p className="text-[13px] text-danger">{error}</p> : null}

              <button
                type="submit"
                disabled={state === "loading"}
                className="h-12 w-full rounded-full bg-brand font-semibold text-white transition-shadow hover:shadow-[var(--shadow-glow)] disabled:opacity-60"
              >
                {state === "loading" ? "접수 중…" : "알림 신청"}
              </button>
              <p className="text-center text-[12px] leading-5 text-subtle">
                신청 시 개인정보처리방침에 따라 출시 안내 목적에 한해 정보가 사용됩니다.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
