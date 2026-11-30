import { useState, useEffect } from 'react';

/**
 * Hook providing real-time live clock metrics updating every 1000ms.
 */
export function useLiveTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    // Sync with next second boundary for crisp ticking
    const nowMs = Date.now();
    const delay = 1000 - (nowMs % 1000);

    let intervalId;
    const timeoutId = setTimeout(() => {
      setNow(new Date());
      intervalId = setInterval(() => {
        setNow(new Date());
      }, 1000);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  const unixSeconds = Math.floor(now.getTime() / 1000);
  const unixMs = now.getTime();

  return {
    now,
    unixSeconds,
    unixMs,
  };
}
