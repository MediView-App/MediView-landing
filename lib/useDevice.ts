"use client";

import { useEffect, useState } from "react";

export type Device = "ios" | "android" | "desktop";

/** UA 기반 기기 판별. SSR 에서는 desktop 으로 시작해 마운트 후 보정한다. */
export function useDevice(): Device {
  const [device, setDevice] = useState<Device>("desktop");
  useEffect(() => {
    const ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/i.test(ua)) setDevice("ios");
    else if (/Android/i.test(ua)) setDevice("android");
    else setDevice("desktop");
  }, []);
  return device;
}
