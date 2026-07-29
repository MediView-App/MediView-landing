import { NextResponse } from "next/server";

/**
 * 출시 사전등록 접수.
 *
 * PREREGISTER_WEBHOOK_URL(서버 전용)이 설정되어 있으면 그쪽(백엔드/시트/Slack 등)
 * 으로 전달하고, 없으면 접수만 확인한다. 이메일 형식은 항상 검증한다.
 */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: { email?: string; phone?: string; role?: string };
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const role = body.role === "org" ? "org" : "patient";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ message: "올바른 이메일을 입력해 주세요." }, { status: 400 });
  }

  const sink = process.env.PREREGISTER_WEBHOOK_URL;
  if (sink) {
    try {
      const r = await fetch(sink, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone, role, source: "landing", at: new Date().toISOString() }),
        cache: "no-store",
      });
      if (!r.ok) {
        return NextResponse.json(
          { message: "접수 중 문제가 발생했어요. 잠시 후 다시 시도해 주세요." },
          { status: 502 },
        );
      }
    } catch {
      return NextResponse.json(
        { message: "접수 서버에 연결할 수 없어요. 잠시 후 다시 시도해 주세요." },
        { status: 502 },
      );
    }
  } else {
    // 싱크 미설정 환경 — 접수 자체는 성공으로 보되 서버 로그에 남긴다.
    console.info("[preregister]", JSON.stringify({ email, phone, role }));
  }

  return NextResponse.json({ ok: true });
}
