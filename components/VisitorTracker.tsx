'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.adoretech.cloud';
const VISITOR_ID_KEY = 'visitor-count-id';
const SUMMIT_PAGE = '/TechSummit2027';
const SUMMIT_FIRST_VISITOR = 201;

function getVisitorId() {
  try {
    const existingId = window.localStorage.getItem(VISITOR_ID_KEY);
    if (existingId) return existingId;

    const visitorId = crypto.randomUUID();
    window.localStorage.setItem(VISITOR_ID_KEY, visitorId);
    return visitorId;
  } catch {
    return crypto.randomUUID();
  }
}

export default function VisitorTracker() {
  const pathname = usePathname();
  const isSummit = pathname === '/summit';
  const [summitCount, setSummitCount] = useState<number | null>(null);

  useEffect(() => {
    if (!pathname) return;
    const controller = new AbortController();

    void fetch(`${API_URL}/api/visits`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Visitor-Id': getVisitorId(),
      },
      credentials: 'include',
      body: JSON.stringify({ page: isSummit ? SUMMIT_PAGE : pathname }),
      signal: controller.signal,
    }).then(async response => {
      if (!isSummit || !response.ok) return;
      const { unique_visitors } = await response.json();
      if (Number.isSafeInteger(unique_visitors) && unique_visitors > 0) {
        // The API already includes the current visitor in its total.
        setSummitCount(SUMMIT_FIRST_VISITOR + unique_visitors - 1);
      }
    }).catch(() => undefined);

    return () => controller.abort();
  }, [isSummit, pathname]);

  if (!isSummit) return null;

  return (
    <div className="pointer-events-none fixed bottom-5 left-5 z-50 rounded-full border border-amber-400/40 bg-slate-900/95 px-4 py-2 text-sm font-semibold text-amber-300 shadow-lg shadow-black/30 backdrop-blur-sm">
      Visitor count: {summitCount ?? `${SUMMIT_FIRST_VISITOR}+`}
    </div>
  );
}
