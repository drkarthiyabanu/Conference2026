'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.adoretech.cloud';
const VISITOR_ID_KEY = 'visitor-count-id';
const SUMMIT_VISITS = '/api/summit/visits';
const SUMMIT_FIRST_VISITOR = 201;

function newVisitorId() {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  // randomUUID is unavailable when testing over a local network HTTP address.
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-');
}

function getVisitorId() {
  try {
    const existingId = window.localStorage.getItem(VISITOR_ID_KEY);
    if (existingId) return existingId;

    const visitorId = newVisitorId();
    window.localStorage.setItem(VISITOR_ID_KEY, visitorId);
    return visitorId;
  } catch {
    return newVisitorId();
  }
}

export default function VisitorTracker() {
  const pathname = usePathname();
  const isSummit = pathname === '/summit';
  const [summitCount, setSummitCount] = useState<number | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    if (!pathname) return;
    const controller = new AbortController();
    const visitorId = getVisitorId();

    if (!isSummit) {
      void fetch(`${API_URL}/api/visits`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Visitor-Id': visitorId },
        credentials: 'include',
        body: JSON.stringify({ page: pathname }),
        signal: controller.signal,
      }).catch(() => undefined);
      return () => controller.abort();
    }

    let recorded = false;
    let pending = false;
    async function refresh() {
      if (pending || document.hidden) return;
      pending = true;
      try {
        const response = await fetch(SUMMIT_VISITS, {
          method: recorded ? 'GET' : 'POST',
          headers: recorded ? {} : { 'X-Visitor-Id': visitorId },
          cache: 'no-store',
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]),
        });
        if (!response.ok) throw new Error('Summit counter unavailable');
        const { unique_visitors } = await response.json();
        if (!Number.isSafeInteger(unique_visitors) || unique_visitors < 1) {
          throw new Error('Invalid Summit count');
        }
        recorded = true;
        setSummitCount(SUMMIT_FIRST_VISITOR + unique_visitors - 1);
        setUnavailable(false);
      } catch {
        if (!controller.signal.aborted) setUnavailable(true);
      } finally {
        pending = false;
      }
    }

    void refresh();
    const interval = window.setInterval(refresh, 30000);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('online', refresh);
    return () => {
      controller.abort();
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('online', refresh);
    };
  }, [isSummit, pathname]);

  if (!isSummit) return null;

  return (
    <div className="pointer-events-none fixed bottom-5 left-5 z-50 rounded-full border border-amber-400/40 bg-slate-900/95 px-4 py-2 text-sm font-semibold text-amber-300 shadow-lg shadow-black/30 backdrop-blur-sm">
      Visitor count: {summitCount ?? (unavailable ? 'unavailable' : '…')}
    </div>
  );
}
