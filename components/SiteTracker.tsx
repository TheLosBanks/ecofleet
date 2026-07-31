"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function beacon(type: string) {
  try {
    const body = new Blob([JSON.stringify({ type })], { type: "application/json" });
    if (!navigator.sendBeacon("/api/track", body)) {
      fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type }), keepalive: true });
    }
  } catch {
    /* never break the page over analytics */
  }
}

export default function SiteTracker() {
  const pathname = usePathname();

  useEffect(() => {
    beacon("page_view");
  }, [pathname]);

  return null;
}
