"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

/** 주어진 값을 QR 데이터 URL 로 렌더. 데스크톱 방문자가 휴대폰으로 스캔하도록. */
export function QrCode({ value, size = 128, label }: { value: string; size?: number; label?: string }) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    QRCode.toDataURL(value, { margin: 1, width: size * 2, errorCorrectionLevel: "M" })
      .then((url) => alive && setSrc(url))
      .catch(() => alive && setSrc(null));
    return () => {
      alive = false;
    };
  }, [value, size]);

  if (!src) return null;
  return (
    <div className="inline-flex flex-col items-center gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={label ?? "QR 코드"}
        width={size}
        height={size}
        className="rounded-xl bg-white p-2 shadow-e1"
      />
      {label ? <span className="text-[13px] text-white/80">{label}</span> : null}
    </div>
  );
}
