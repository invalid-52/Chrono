import React from 'react';
import { useLiveTime } from '../hooks/useLiveTime.js';

export function LiveClock({ onUseNow, selectedTimezone }) {
  const { unixSeconds, now } = useLiveTime();

  // Format live local time
  const formattedTime = new Intl.DateTimeFormat('en-US', {
    timeZone: selectedTimezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  return (
    <div className="live-clock-card" aria-label="Real-time live clock">
      <div className="live-status">
        <span className="live-pulse-dot" aria-hidden="true" />
        <span className="live-label">LIVE</span>
      </div>

      <div className="live-values">
        <span className="live-unix" title="Current Unix seconds timestamp">
          {unixSeconds}
        </span>
        <span className="live-divider" aria-hidden="true">·</span>
        <span className="live-human" title="Current formatted time">
          {formattedTime}
        </span>
      </div>

      <button
        type="button"
        className="btn-use-now"
        onClick={() => onUseNow(unixSeconds)}
        title="Populate converter with current timestamp"
        aria-label="Use current timestamp in converter"
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 4 23 10 17 10" />
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
        </svg>
        <span>Use Now</span>
      </button>
    </div>
  );
}
